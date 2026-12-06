import { NextResponse } from "next/server";

// Saves feedback from Proot's "Send Feedback…" form to Airtable. The table
// needs these fields, named exactly so (Airtable is case-sensitive): message
// (long text), email (email), version, "macos version" and "macos model"
// (single line text).
const TOKEN = process.env.AIRTABLE_TOKEN;
const BASE = process.env.AIRTABLE_BASE_ID;
const TABLE = process.env.AIRTABLE_FEEDBACK_TABLE ?? "Proot Feedback";

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Couldn't read that." }, { status: 400 });
  }

  // Bots fill every field; people never see this one.
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const message = text(body.message, 5000);
  const email = text(body.email, 200);
  if (message.length < 3) {
    return NextResponse.json({ error: "Write a little more first." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  if (!TOKEN || !BASE) {
    console.error("proot-feedback: AIRTABLE_TOKEN or AIRTABLE_BASE_ID is missing");
    return NextResponse.json({ error: "Feedback isn't set up yet. Please try again later." }, { status: 503 });
  }

  const fields: Record<string, string> = {
    message,
    version: text(body.version, 40),
    "macos version": text(body.macos, 40),
    "macos model": text(body.mac, 60),
  };
  if (email) fields.email = email;

  const response = await fetch(`https://api.airtable.com/v0/${BASE}/${encodeURIComponent(TABLE)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ fields, typecast: true }),
  });
  if (!response.ok) {
    console.error("proot-feedback: Airtable said", response.status, await response.text());
    return NextResponse.json({ error: "Something went wrong saving that. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
