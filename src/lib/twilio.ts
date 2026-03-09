import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappFrom = process.env.TWILIO_WHATSAPP_NUMBER; // e.g. "whatsapp:+14155238886"

function isConfigured(): boolean {
  return !!(accountSid && authToken && whatsappFrom);
}

function getClient() {
  if (!accountSid || !authToken) {
    throw new Error("Twilio credentials not configured");
  }
  return twilio(accountSid, authToken);
}

/**
 * Send a WhatsApp message to a phone number via Twilio.
 * Phone must include country code, e.g. "+919876543210"
 * Returns the message SID on success, or null if Twilio is not configured.
 */
export async function sendWhatsAppMessage(
  to: string,
  body: string
): Promise<string | null> {
  if (!isConfigured()) {
    console.log("[WhatsApp] Twilio not configured — skipping real message. Body:", body.substring(0, 80));
    return null;
  }

  try {
    const client = getClient();

    // Clean phone number: remove spaces, dashes, parentheses
    const cleanPhone = to.replace(/[\s\-()]/g, "");

    // Ensure the "to" number has whatsapp: prefix
    const toNumber = cleanPhone.startsWith("whatsapp:") ? cleanPhone : `whatsapp:${cleanPhone}`;

    console.log(`[WhatsApp] Sending to ${toNumber} from ${whatsappFrom}...`);

    const message = await client.messages.create({
      from: whatsappFrom,
      to: toNumber,
      body,
    });

    console.log(`[WhatsApp] ✅ Sent to ${to} — SID: ${message.sid}`);
    return message.sid;
  } catch (error: unknown) {
    const err = error as { message?: string; code?: number; status?: number };
    console.error(`[WhatsApp] ❌ Failed to send to ${to}:`, err.message || error);
    if (err.code) console.error(`[WhatsApp] Error code: ${err.code}, Status: ${err.status}`);
    return null;
  }
}

/**
 * Validate that an incoming webhook request is from Twilio.
 * Uses X-Twilio-Signature header validation.
 */
export function validateTwilioRequest(
  signature: string,
  url: string,
  params: Record<string, string>
): boolean {
  if (!authToken) return false;
  return twilio.validateRequest(authToken, signature, url, params);
}

export { isConfigured as isTwilioConfigured };
