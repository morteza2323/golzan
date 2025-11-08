// app/api/logout/route.js
import { NextResponse } from "next/server";
import { getDb } from "../../lib/mongo";

export async function POST() {
  try {
    const cookieStore = await import("next/headers").then(m => m.cookies()); // await cookies()
    const sid = cookieStore.get("sid")?.value;

    if (sid) {
      const db = await getDb();
      await db.collection("sessions").deleteOne({ sessionId: sid });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set({
      name: "sid",
      value: "",
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      expires: new Date(0),
    });
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
