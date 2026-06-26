import nodemailer from 'nodemailer';

/**
 * Sends a notification when someone signs up for launch updates.
 * Like the database connection, this is entirely optional: if Zoho SMTP
 * credentials aren't set, this silently does nothing rather than
 * throwing, so the signup form still works (and still returns success
 * to the visitor) even before email is configured.
 */
export async function notifyNewSignup(email: string): Promise<void> {
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASSWORD;
  const notifyTo = process.env.STUDIO_NOTIFICATION_EMAIL || user;

  if (!user || !pass || !notifyTo) {
    console.log(`[notify] New signup: ${email} (email not configured, logged only)`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.com',
      port: Number(process.env.ZOHO_SMTP_PORT || 465),
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Aura Studio — Coming Soon" <${user}>`,
      to: notifyTo,
      subject: 'New launch signup',
      text: `New signup for launch updates: ${email}`,
      html: `<p>New signup for launch updates: <strong>${escapeHtml(email)}</strong></p>`,
    });
  } catch (error) {
    console.error('[notify] Failed to send signup notification email:', error);
  }
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
