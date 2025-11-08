// app/api/session/route.js
import { NextResponse } from "next/server";
import { getDb } from "../../lib/mongo";

export async function GET() {
  try {
    const store = await import("next/headers").then(m => m.cookies());
    const sid = store.get("sid")?.value;
    if (!sid) return NextResponse.json({ loggedIn: false });

    const db = await getDb();
    const s = await db.collection("sessions").findOne({ sessionId: sid });
    if (!s) return NextResponse.json({ loggedIn: false });

    // optionally check expiry:
    if (s.expiresAt && new Date(s.expiresAt) < new Date()) {
      await db.collection("sessions").deleteOne({ sessionId: sid });
      return NextResponse.json({ loggedIn: false });
    }

    return NextResponse.json({ loggedIn: true, username: s.username });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ loggedIn: false }, { status: 500 });
  }
}
