// Contact handler. Runtime: Node.js 20+ (AWS SDK v3 is bundled).
// Config via Lambda environment variables (not secrets): TO_EMAIL, FROM_EMAIL, ALLOWED_ORIGIN
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
const ses = new SESv2Client({});
const ORIGIN = process.env.ALLOWED_ORIGIN;
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST,OPTIONS' };
const reply = (code, body) => ({ statusCode: code, headers: { ...cors, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').slice(0, max).trim();

export const handler = async (event) => {
  if (event.requestContext?.http?.method === 'OPTIONS') return reply(204, {});
  let d;
  try { d = JSON.parse(event.body || '{}'); } catch { return reply(400, { error: 'Bad request' }); }
  if (d.website) return reply(200, { ok: true }); // honeypot: pretend success
  const name = clean(d.name, 100), email = clean(d.email, 150), message = String(d.message ?? '').slice(0, 2000).trim();
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) return reply(400, { error: 'Invalid input' });
  const text = `Name: ${name}\nEmail: ${email}\nPhone: ${clean(d.phone, 30)}\nVehicle: ${clean(d.vehicle, 100)}\nPackage: ${clean(d.pkg, 50)}\n\n${message}`;
  try {
    await ses.send(new SendEmailCommand({
      FromEmailAddress: process.env.FROM_EMAIL,
      Destination: { ToAddresses: [process.env.TO_EMAIL] },
      ReplyToAddresses: [email],
      Content: { Simple: { Subject: { Data: `New estimate request from ${name}` }, Body: { Text: { Data: text } } } },
    }));
    return reply(200, { ok: true });
  } catch (err) {
    console.error('SES error', err.name);
    return reply(500, { error: 'Send failed' });
  }
};
