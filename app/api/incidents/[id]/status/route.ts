import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Incident } from "@/models/Incident";
import { getSession } from "@/lib/session";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const { id } = await params;
  const { status, event, escalationReason, resolutionOwnership } = await req.json();

  const update: Record<string, unknown> = {
    status,
    $push: {
      timeline: {
        event: event ?? `Status changed to ${status}`,
        actor: session.name ?? session.email ?? "System",
        timestamp: new Date(),
      },
    },
  };

  if (status === "Escalated") {
    update.escalatedAt = new Date();
    if (escalationReason) update.escalationReason = escalationReason;
  }
  if (status === "Resolved") {
    update.resolvedAt = new Date();
    if (resolutionOwnership) update.resolutionOwnership = resolutionOwnership;
  }

  const incident = await Incident.findByIdAndUpdate(id, update, { new: true }).lean();
  if (!incident) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
