import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name too short").max(80),
  email: z.string().email("Invalid email"),
  type: z.string().min(2).max(40),
  message: z.string().min(10, "Tell us a bit more").max(2000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 422 },
    );
  }

  // Lightweight by design: no DB. In production this would forward to email/CRM.
  console.log("[RUSHWAY] new project inquiry:", {
    name: parsed.data.name,
    email: parsed.data.email,
    type: parsed.data.type,
    ts: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    message: "Thanks — we read every inquiry and reply within 2 working days.",
  });
}
