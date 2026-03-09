import { NextResponse } from "next/server";
import { getRooms, updateRoomStatus } from "@/lib/dataStore";

export async function GET() {
  return NextResponse.json(getRooms());
}

export async function PATCH(request: Request) {
  const { roomNumber, status } = await request.json();
  if (!roomNumber || !status) {
    return NextResponse.json({ error: "roomNumber and status required" }, { status: 400 });
  }
  const room = updateRoomStatus(roomNumber, status);
  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }
  return NextResponse.json(room);
}
