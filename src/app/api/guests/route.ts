import { NextResponse } from "next/server";
import { getGuests, checkInGuest, checkOutGuest } from "@/lib/dataStore";
import { addChatMessage } from "@/lib/dataStore";
import { getWelcomeMessage } from "@/lib/botLogic";
import { sendWhatsAppMessage } from "@/lib/twilio";

export async function GET() {
  return NextResponse.json(getGuests());
}

export async function POST(request: Request) {
  const { name, phone, roomNumber } = await request.json();
  if (!name || !phone || !roomNumber) {
    return NextResponse.json({ error: "name, phone, and roomNumber required" }, { status: 400 });
  }
  const guest = checkInGuest(name, phone, roomNumber);
  if (!guest) {
    return NextResponse.json({ error: "Room not available" }, { status: 400 });
  }

  // Auto-send welcome message (in-app + real WhatsApp)
  const welcomeMsg = getWelcomeMessage();
  addChatMessage(guest.id, welcomeMsg, "bot");
  await sendWhatsAppMessage(guest.phone, welcomeMsg);

  return NextResponse.json(guest, { status: 201 });
}

export async function PATCH(request: Request) {
  const { guestId, rating } = await request.json();
  if (!guestId) {
    return NextResponse.json({ error: "guestId required" }, { status: 400 });
  }
  const guest = checkOutGuest(guestId, rating);
  if (!guest) {
    return NextResponse.json({ error: "Guest not found or already checked out" }, { status: 404 });
  }
  return NextResponse.json(guest);
}
