import { NextResponse } from "next/server";

// Contact form handler — wire to email/CRM later.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json(
      { error: "name, email and message are required" },
      { status: 400 }
    );
  }
  // TODO: forward to email service / CRM
  return NextResponse.json({ ok: true });
}
