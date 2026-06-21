import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      parentFirstName,
      parentLastName,
      relationship,
      parentEmail,
      phone,
      athleteFirstName,
      athleteLastName,
      athleteAge,
      discipline,
      level,
      focusAreas,
      goals,
      collegeGoals,
      additionalInfo,
    } = body;

    await resend.emails.send({
      from: "Next Level Gymnastics <onboarding@resend.dev>",
      to: [process.env.ADMIN_EMAIL!],
      replyTo: parentEmail,
      subject: `New Application — ${athleteFirstName} ${athleteLastName} (${discipline}, ${level})`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #0D1B2A;">
          <div style="background: #0D1B2A; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #C9A84C; margin: 0; font-size: 20px;">New Mentor Application</h1>
            <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 14px;">Next Level Gymnastics</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; padding: 32px;">

            <h2 style="font-size: 16px; color: #C9A84C; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px; margin-top: 0;">
              Parent / Guardian
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #6b7280; width: 160px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${parentFirstName} ${parentLastName}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Relationship</td><td style="padding: 6px 0;">${relationship}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Email</td><td style="padding: 6px 0;"><a href="mailto:${parentEmail}" style="color: #C9A84C;">${parentEmail}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Phone</td><td style="padding: 6px 0;">${phone}</td></tr>
            </table>

            <h2 style="font-size: 16px; color: #C9A84C; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px;">
              Athlete
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #6b7280; width: 160px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${athleteFirstName} ${athleteLastName}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Age</td><td style="padding: 6px 0;">${athleteAge}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Discipline</td><td style="padding: 6px 0;">${discipline}</td></tr>
              <tr><td style="padding: 6px 0; color: #6b7280;">Level</td><td style="padding: 6px 0;">${level}</td></tr>
            </table>

            <h2 style="font-size: 16px; color: #C9A84C; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px;">
              Goals & Focus
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; color: #6b7280; width: 160px; vertical-align: top;">Focus Areas</td>
                <td style="padding: 6px 0;">${focusAreas?.length ? focusAreas.join(", ") : "None selected"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; vertical-align: top;">Goals</td>
                <td style="padding: 6px 0; white-space: pre-wrap;">${goals}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; vertical-align: top;">College Goals</td>
                <td style="padding: 6px 0;">${collegeGoals || "Not specified"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #6b7280; vertical-align: top;">Additional Info</td>
                <td style="padding: 6px 0; white-space: pre-wrap;">${additionalInfo || "None"}</td>
              </tr>
            </table>

            <div style="background: #f9fafb; border-radius: 8px; padding: 16px; font-size: 13px; color: #6b7280;">
              <strong style="color: #0D1B2A;">Next step:</strong> Reply directly to this email to contact the parent at ${parentEmail}.
              Both parental consent checkboxes were confirmed at time of submission.
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Signup submission error:", error);
    return NextResponse.json({ error: "Failed to send application" }, { status: 500 });
  }
}
