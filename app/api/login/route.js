// app/api/login/route.js
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getDb } from "../../lib/mongo";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    // ساده: اعتبارسنجی با مقادیر در .env (یا بهتر: با users در DB و رمز هش)
    if (username !== process.env.ADMIN_USER || password !== process.env.ADMIN_PASS) {
      return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
    }

    const db = await getDb();
    const sessions = db.collection("sessions");

    const sessionId = randomUUID();
    const now = new Date();
    const expires = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 7); // 7 روز

    await sessions.insertOne({
      sessionId,
      username,
      createdAt: now,
      expiresAt: expires,
    });

    const res = NextResponse.json({ ok: true });
    // کوکی HttpOnly — در dev ممکنه secure: false باشد
    res.cookies.set({
      name: "sid",
      value: sessionId,
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      expires,
    });

    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
