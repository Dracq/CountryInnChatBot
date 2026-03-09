import { NextResponse } from "next/server";
import { sendWhatsAppMessage, isTwilioConfigured } from "@/lib/twilio";

export async function GET() {
  const configured = isTwilioConfigured();
  const sid = process.env.TWILIO_ACCOUNT_SID || "";
  const from = process.env.TWILIO_WHATSAPP_NUMBER || "";

  return NextResponse.json({
    configured,
    accountSidPrefix: sid.substring(0, 2),
    accountSidLength: sid.length,
    fromNumber: from,
    hint: sid.startsWith("AC")
      ? "SID looks correct (starts with AC)"
      : `⚠️ SID starts with "${sid.substring(0, 2)}" — Twilio Account SIDs must start with "AC". Check your Twilio Console.`,
  });
}

export async function POST(request: Request) {
  const { phone } = await request.json();
  if (!phone) {
    return NextResponse.json({ error: "Send { phone: \"+91XXXXXXXXXX\" }" }, { status: 400 });
  }

  const result = await sendWhatsAppMessage(phone, "👋 Test message from Country Inn & Suites Manipal concierge bot!");

  return NextResponse.json({
    success: !!result,
    messageSid: result,
    note: result ? "Message sent!" : "Failed — check terminal logs for error details.",
  });
}
