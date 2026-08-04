import { Resend } from 'resend';

export async function POST(req: Request) {
  try {
    // ponytail: constructed per-request so a missing key can't break the build
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    await resend.emails.send({
      from: 'Diarch Group Website <onboarding@resend.dev>',
      to: 'info@diarchgroup.com',
      replyTo: email,
      subject: `[Diarch Group] ${subject || 'General Inquiry'} — ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #0d1117;">
          <div style="border-bottom: 2px solid #1f4d8c; padding-bottom: 16px; margin-bottom: 24px;">
            <h2 style="margin: 0; font-size: 20px; color: #1f4d8c;">Diarch Group — New Contact Inquiry</h2>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 120px; color: #4a5260;">Name</td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4a5260;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #1f4d8c;">${email}</a></td>
            </tr>
            ${phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #4a5260;">Phone</td><td style="padding: 8px 0;">${phone}</td></tr>` : ''}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4a5260;">Subject</td>
              <td style="padding: 8px 0;">${subject || 'General Inquiry'}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding: 20px; background: #f4f1e9; border-left: 3px solid #1f4d8c; border-radius: 2px;">
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #dcd6c5; font-size: 12px; color: #8a8472;">
            Sent from diarchgroup.com · EST. 2014 · BIHAR · INDIA · GLOBAL
          </div>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return Response.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
