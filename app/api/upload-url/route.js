// app/api/upload-url/route.js
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";

const s3 = new S3Client({
  region: process.env.ARVAN_REGION,
  endpoint: process.env.ARVAN_ENDPOINT,
  credentials: {
    accessKeyId: process.env.ARVAN_ACCESS_KEY,
    secretAccessKey: process.env.ARVAN_SECRET_KEY,
  },
  forcePathStyle: true,
});

const pickExt = (filename, type) => {
  const byName = filename?.split(".").pop()?.toLowerCase();
  if (byName && byName.length <= 5) return byName;
  const map = {
    "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif",
    "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov", "video/x-matroska": "mkv",
  };
  return map[type] || "bin";
};

export async function POST(req) {
  try {
    const { filename, contentType, folder = "projects" } = await req.json();
    if (!filename || !contentType) {
      return NextResponse.json({ error: "filename و contentType لازم است" }, { status: 400 });
    }

    const ext = pickExt(filename, contentType);
    const key = `${folder}/${randomUUID()}.${ext}`;

    const command = new PutObjectCommand({
      Bucket: process.env.ARVAN_BUCKET,
      Key: key,
      ContentType: contentType,
      ACL: "public-read",
    });

    const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 }); // 5 دقیقه
    const publicUrl = `${process.env.ARVAN_PUBLIC_BASE}/${key}`;

    return NextResponse.json({
      uploadUrl,
      publicUrl,
      headers: { "Content-Type": contentType, "x-amz-acl": "public-read" },
      key,
    });
  } catch (e) {
    console.error("presign error:", e);
    return NextResponse.json({ error: "presign failed" }, { status: 500 });
  }
}
