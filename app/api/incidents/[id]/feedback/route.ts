import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Incident } from "@/models/Incident";
import { getSession } from "@/lib/session";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const { id } = await params;
  const { rating, comments } = await req.json();
  await Incident.findByIdAndUpdate(id, { feedbackRating: rating, feedbackComments: comments });
  return NextResponse.json({ ok: true });
}
