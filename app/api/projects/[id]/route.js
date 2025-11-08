// app/api/projects/[id]/route.js
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { connectDB } from "@/app/lib/mongodb";
import Project from "@/app/models/Project";

// S3 (Arvan)
const s3 = new S3Client({
  region: process.env.ARVAN_REGION,
  endpoint: process.env.ARVAN_ENDPOINT,
  credentials: {
    accessKeyId: process.env.ARVAN_ACCESS_KEY,
    secretAccessKey: process.env.ARVAN_SECRET_KEY,
  },
  forcePathStyle: true,
});

// کمکی: استخراج کلید (Key) از URL عمومی آروان
function getKeyFromUrl(url) {
  if (!url) return null;
  try {
    // اگر مبنا مشخص شده (ARVAN_PUBLIC_BASE)
    const base = process.env.ARVAN_PUBLIC_BASE?.replace(/\/+$/, ""); // بدون اسلش انتهایی
    if (base && url.startsWith(base + "/")) {
      return decodeURIComponent(url.slice(base.length + 1));
    }
    // روش عمومی: از pathname آدرس
    const u = new URL(url);
    // pathname اولش "/" دارد
    return decodeURIComponent(u.pathname.replace(/^\/+/, ""));
  } catch {
    return null;
  }
}

export async function DELETE(request, context) {
  // ⬅️ نکته Next.js 16: params را مستقیم await کن
  const params = await context.params;

  try {
    await connectDB();

    const idParam = params?.id;
    if (!idParam) {
      return NextResponse.json(
        { error: "Missing id parameter" },
        { status: 400 }
      );
    }

    const numericId = parseInt(idParam, 10);
    if (Number.isNaN(numericId)) {
      return NextResponse.json(
        { error: "Invalid numeric id" },
        { status: 400 }
      );
    }

    // اول سند را پیدا کن تا URLها را داشته باشیم
    const doc = await Project.findOne({ numericId });
    if (!doc) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // کلیدهای فایل‌ها را از URL بگیر
    const candidates = [doc.imageUrl, doc.videoUrl].filter(Boolean);
    const keys = candidates.map(getKeyFromUrl).filter(Boolean); // فقط کلیدهای معتبر

    const removed = [];
    const failed = [];

    // حذف فایل‌ها از آروان (best-effort)
    for (const key of keys) {
      try {
        await s3.send(
          new DeleteObjectCommand({
            Bucket: process.env.ARVAN_BUCKET,
            Key: key,
          })
        );
        removed.push(key);
      } catch (err) {
        console.error("❌ S3 delete error:", key, err);
        failed.push(key);
      }
    }

    // در نهایت حذف از پایگاه‌داده
    await Project.deleteOne({ _id: doc._id });

    return NextResponse.json(
      {
        success: true,
        message: "Project deleted",
        removedKeys: removed,
        failedKeys: failed, // اگر چیزی اینجا بود، فقط هشدار است
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("❌ Error deleting project:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request, context) {
  const params = await context.params;

  try {
    await connectDB();

    const idParam = params?.id;
    if (!idParam) {
      return NextResponse.json(
        { error: "Missing id parameter" },
        { status: 400 }
      );
    }

    const numericId = parseInt(idParam, 10);
    if (Number.isNaN(numericId)) {
      return NextResponse.json(
        { error: "Invalid numeric id" },
        { status: 400 }
      );
    }

    const data = await request.json();
    const { title, capacity, description, categories, imageUrl, videoUrl } =
      data;

    const project = await Project.findOne({ numericId });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // 🔸 اگر لینک جدید تصویر یا ویدیو فرق داشته باشد، فایل قبلی حذف شود
    const oldKeys = [];
    if (imageUrl && imageUrl !== project.imageUrl) {
      const oldImageKey = getKeyFromUrl(project.imageUrl);
      if (oldImageKey) oldKeys.push(oldImageKey);
    }
    if (videoUrl && videoUrl !== project.videoUrl) {
      const oldVideoKey = getKeyFromUrl(project.videoUrl);
      if (oldVideoKey) oldKeys.push(oldVideoKey);
    }

    for (const key of oldKeys) {
      try {
        await s3.send(
          new DeleteObjectCommand({
            Bucket: process.env.ARVAN_BUCKET,
            Key: key,
          })
        );
      } catch (err) {
        console.warn("⚠️ Could not delete old file:", key, err);
      }
    }

    // 🔹 به‌روزرسانی داده‌ها
    const updated = await Project.findOneAndUpdate(
      { numericId },
      {
        $set: { title, capacity, description, categories, imageUrl, videoUrl },
      },
      { new: true }
    );

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("❌ PATCH error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(_req, { params }) {
  // در برخی نسخه‌ها params «promise-like» است، این روش امن است:
  const resolved = await params;
  const idRaw = Array.isArray(resolved?.id) ? resolved.id[0] : resolved?.id;

  if (!idRaw) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  try {
    await connectDB();

    let project = null;

    // اگر شماره‌ای ذخیره می‌کنی:
    const asNumber = Number(idRaw);
    if (!Number.isNaN(asNumber)) {
      project = await Project.findOne({ numericId: asNumber });
    }

    // در غیر این صورت اگر با _id مونگو می‌خوای:
    if (!project && /^[a-f\d]{24}$/i.test(idRaw)) {
      project = await Project.findById(idRaw);
    }

    if (!project) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(project, { status: 200 });
  } catch (err) {
    console.error("GET /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
