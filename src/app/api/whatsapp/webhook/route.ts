import { NextResponse } from "next/server";
import {
  getGuestByPhone,
  addChatMessage,
  createServiceRequest,
} from "@/lib/dataStore";
import { getBotResponse } from "@/lib/botLogic";
import { sendWhatsAppMessage, validateTwilioRequest, isTwilioConfigured } from "@/lib/twilio";

/**
 * POST /api/whatsapp/webhook
 *
 * Twilio sends incoming WhatsApp messages here as form-encoded POST data.
 * We process the guest's message through botLogic and reply via Twilio.
 *
 * Twilio expects a 200 response (with optional TwiML, but we reply via API instead).
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  let body: Record<string, string> = {};

  if (contentType.includes("application/x-www-form-urlencoded")) {
    const formData = await request.formData();
    formData.forEach((value, key) => {
      body[key] = value.toString();
    });
  } else {
    body = await request.json();
  }

  const from = body.From || body.from || ""; // e.g. "whatsapp:+919876543210"
  const incomingMessage = body.Body || body.body || "";

  if (!from || !incomingMessage) {
    return NextResponse.json({ error: "Missing From or Body" }, { status: 400 });
  }

  // Validate Twilio signature in production
  if (isTwilioConfigured() && process.env.TWILIO_VALIDATE_SIGNATURE === "true") {
    const signature = request.headers.get("x-twilio-signature") || "";
    const url = process.env.TWILIO_WEBHOOK_URL || "";
    if (!validateTwilioRequest(signature, url, body)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }
  }

  // Extract phone number (strip "whatsapp:" prefix)
  const phone = from.replace("whatsapp:", "");

  // Find the checked-in guest by phone
  const guest = getGuestByPhone(phone);
  if (!guest) {
    // Unknown number — send a polite reply
    await sendWhatsAppMessage(
      phone,
      "🏨 Thank you for contacting Country Inn & Suites, Manipal. Please check in at the front desk to activate the concierge service."
    );
    return NextResponse.json({ status: "unknown_guest" });
  }

  // Save the guest's incoming message
  addChatMessage(guest.id, incomingMessage, "guest");

  // Get bot response
  const botResponse = getBotResponse(incomingMessage);
  addChatMessage(guest.id, botResponse.text, "bot");

  // Create service request if needed
  if (botResponse.createServiceRequest) {
    createServiceRequest(guest.id, guest.roomNumber, botResponse.createServiceRequest);
  }

  // Send reply back via WhatsApp
  await sendWhatsAppMessage(phone, botResponse.text);

  return NextResponse.json({ status: "ok" });
}

/**
 * GET /api/whatsapp/webhook
 * Twilio may send a GET for verification. Just return 200.
 */
export async function GET() {
  return NextResponse.json({ status: "Country Inn WhatsApp webhook is active" });
}
