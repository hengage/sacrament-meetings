import type { NextRequest } from "next/server";
import { getMeetings, getMeetingsByDate } from "@/lib/meetings-db";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  const query = request.nextUrl.searchParams.get("query") ?? "";
  const page = Number(request.nextUrl.searchParams.get("page")) || 1;
  const meetings = date ? await getMeetingsByDate(date) : await getMeetings(query, page);

  return Response.json({ meetings });
}
