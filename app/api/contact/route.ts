import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, reason, message } = await req.json();

    await resend.emails.send({
      from: "Next Level Gymnastics <onboarding@resend.dev>",
      to: [process.env.ADMIN_EMAIL!],
      replyTo: email,
      subject: `Contact: ${reason} — ${firstName} ${lastName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #0D1B2A;">
          <div style="background: #0D1B2A; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #C9A84C; margin: 0; font-size: 20px;">New Contact Message</h1>
            <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 14px;">Next Level Gymnastics</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; padding: 32px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #6b7280; width: 140px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${firstName} ${lastName}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Email</td><td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #C9A84C;">${email}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Reason</td><td style="padding: 6px 0;">${reason}</td></tr>
            </table>

            <h2 style="font-size: 15px; color: #C9A84C; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px;">Message</h2>
            <p style="font-size: 14px; color: #374151; white-space: pre-wrap; line-height: 1.6;">${message}</p>

            <div style="background: #f9fafb; border-radius: 8px; padding: 16px; font-size: 13px; color: #6b7280; margin-top: 24px;">
              <strong style="color: #0D1B2A;">Reply directly</strong> to this email to respond to ${firstName} at ${email}.
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
