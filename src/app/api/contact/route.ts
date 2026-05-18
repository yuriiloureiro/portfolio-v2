import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

export async function POST(request: NextRequest) {
  const RESEND_KEY = process.env.RESEND_API_KEY;

  if (!RESEND_KEY) {
    return NextResponse.json(
      { error: "Server misconfiguration: missing API KEY" },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Sanity check de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    const fromEmail = process.env.EMAIL_FROM || "hello@loureiroyuri.com";
    const toEmail = process.env.EMAIL_TO || "hello@loureiroyuri.com";

    await resend.emails.send({
      from: `Portfolio <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: subject
        ? `[Portfolio] ${subject} — ${name}`
        : `[Portfolio] Novo contato: ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 24px; color: #111;">
          <h2 style="margin: 0 0 16px; color: #111;">Novo contato via Portfolio</h2>
          <p style="margin: 0 0 8px;"><strong>Nome:</strong> ${name}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p style="margin: 0 0 16px;"><strong>Assunto:</strong> ${subject || "Não informado"}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
          <p style="margin: 0 0 8px;"><strong>Mensagem:</strong></p>
          <p style="white-space: pre-wrap; background: #f9f9f9; padding: 12px; border-radius: 8px; margin: 0;">${message}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Erro na API de contato:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
