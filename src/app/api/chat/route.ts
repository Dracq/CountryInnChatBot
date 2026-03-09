import { NextResponse } from "next/server";
import { getChatMessages, addChatMessage, getGuest, createServiceRequest } from "@/lib/dataStore";
import { getBotResponse } from "@/lib/botLogic";
import { sendWhatsAppMessage } from "@/lib/twilio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const guestId = searchParams.get("guestId");
  return NextResponse.json(getChatMessages(guestId || undefined));
}

export async function POST(request: Request) {
  const { guestId, message } = await request.json();
  if (!guestId || !message) {
    return NextResponse.json({ error: "guestId and message required" }, { status: 400 });
  }

  const guest = getGuest(guestId);
  if (!guest) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }

  // Save guest message
  const guestMsg = addChatMessage(guestId, message, "guest");

  // Get bot response
  const botResponse = getBotResponse(message);
  const botMsg = addChatMessage(guestId, botResponse.text, "bot");

  // Send bot reply to guest's real WhatsApp
  await sendWhatsAppMessage(guest.phone, botResponse.text);

  // Create service request if needed
  if (botResponse.createServiceRequest) {
    createServiceRequest(guestId, guest.roomNumber, botResponse.createServiceRequest);
  }

  return NextResponse.json({ guestMessage: guestMsg, botMessage: botMsg });
}
