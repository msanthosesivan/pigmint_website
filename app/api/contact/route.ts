import { NextResponse } from "next/server";
import { addMessage } from "@/lib/content";

export const dynamic = "force-dynamic";

/** Keeps a copy of every contact message for the dashboard. The visitor's browser then opens WhatsApp. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!message) return NextResponse.json({ error: "Message is empty." }, { status: 400 });
  await addMessage(name, message);
  return NextResponse.json({ ok: true });
}
