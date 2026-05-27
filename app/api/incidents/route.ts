import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { connectDB } from "@/lib/mongodb";
import { Incident } from "@/models/Incident";
import { getSession } from "@/lib/session";

const TILE_META: Record<string, { category: string; subCategory: string; priority: number; urgency: number; impact: number }> = {
  VDI: { category: "Software", subCategory: "VDI", priority: 5, urgency: 3, impact: 3 },
  Printer: { category: "Software", subCategory: "Printer", priority: 5, urgency: 3, impact: 3 },
  Scanner: { category: "Hardware", subCategory: "Scanner", priority: 5, urgency: 3, impact: 3 },
};

export async function GET() {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const incidents = await Incident.find({ userId: session.userId }).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ incidents });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { tile, documentIds, firstMessage } = await req.json();
  await connectDB();

  const meta = tile ? TILE_META[tile] : { category: "", subCategory: "", priority: 0, urgency: 0, impact: 0 };
  const incidentId = `INC-${nanoid(8).toUpperCase()}`;

  const incident = await Incident.create({
    incidentId,
    userId: session.userId,
    status: "Open",
    ...meta,
    conversationHistory: firstMessage
      ? [{ role: "user", content: firstMessage, timestamp: new Date() }]
      : [],
    timeline: [{ event: "Incident Created", actor: session.name ?? session.email, timestamp: new Date() }],
    associatedDocuments: documentIds ?? [],
  });

  return NextResponse.json({ ok: true, incidentId: incident._id.toString(), incidentRef: incident.incidentId });
}
