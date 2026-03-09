import { NextResponse } from "next/server";
import { getDashboardStats } from "@/lib/dataStore";

export async function GET() {
  return NextResponse.json(getDashboardStats());
}
