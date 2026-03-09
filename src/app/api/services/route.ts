import { NextResponse } from "next/server";
import {
  getServiceRequests,
  createServiceRequest,
  updateServiceRequestStatus,
} from "@/lib/dataStore";

export async function GET() {
  return NextResponse.json(getServiceRequests());
}

export async function POST(request: Request) {
  const { guestId, roomNumber, type } = await request.json();
  if (!guestId || !roomNumber || !type) {
    return NextResponse.json({ error: "guestId, roomNumber, and type required" }, { status: 400 });
  }
  const sr = createServiceRequest(guestId, roomNumber, type);
  return NextResponse.json(sr, { status: 201 });
}

export async function PATCH(request: Request) {
  const { id, status } = await request.json();
  if (!id || !status) {
    return NextResponse.json({ error: "id and status required" }, { status: 400 });
  }
  const sr = updateServiceRequestStatus(id, status);
  if (!sr) {
    return NextResponse.json({ error: "Service request not found" }, { status: 404 });
  }
  return NextResponse.json(sr);
}
