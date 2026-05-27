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

function generateAIReply(
  userMessage: string,
  conversationLength: number,
): { reply: string; action?: "escalate" | "resolve" } {
  const lower = userMessage.toLowerCase();

  if (lower.includes("escalate") || lower.includes("still broken") || lower.includes("cannot fix") || lower.includes("not working") && conversationLength > 4) {
    return {
      reply: "I wasn't able to resolve the issue. I'm escalating this to our Trusted Experts for hands-on support.",
      action: "escalate",
    };
  }

  if (lower.includes("fixed") || lower.includes("resolved") || lower.includes("working now") || lower.includes("thank")) {
    return {
      reply: "Awesome, glad that worked! Is there anything else I can help with?",
      action: "resolve",
    };
  }

  if (conversationLength <= 1) {
    return { reply: "Thanks for reaching out! I'm Patch, your AI support assistant. Can you describe what's happening in more detail?" };
  }
  if (conversationLength <= 3) {
    return { reply: "I understand. Let me look into that for you. Have you tried restarting the affected service or device?" };
  }
  return { reply: "Based on what you've described, it sounds like we need to investigate further. Can you provide any error messages or screenshots?" };
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { message, incidentId, tile, documentIds } = await req.json();
  if (!message?.trim()) return NextResponse.json({ error: "Message required" }, { status: 400 });

  await connectDB();

  let incident = incidentId ? await Incident.findById(incidentId) : null;

  if (!incident) {
    const meta = tile ? TILE_META[tile] : { category: "", subCategory: "", priority: 0, urgency: 0, impact: 0 };
    const incRef = `INC-${nanoid(8).toUpperCase()}`;

    incident = await Incident.create({
      incidentId: incRef,
      userId: session.userId,
      status: "Open",
      ...meta,
      conversationHistory: [{ role: "user", content: message, timestamp: new Date() }],
      timeline: [{ event: "Incident Created", actor: session.name ?? session.email, timestamp: new Date() }],
      associatedDocuments: documentIds ?? [],
    });
  } else {
    incident.conversationHistory.push({ role: "user", content: message, timestamp: new Date() });
  }

  const { reply, action } = generateAIReply(message, incident.conversationHistory.length);

  incident.conversationHistory.push({ role: "assistant", content: reply, timestamp: new Date() });

  if (action === "escalate" && incident.status !== "Escalated") {
    incident.status = "Escalated";
    incident.escalatedAt = new Date();
    incident.escalationReason = message;
    incident.resolutionOwnership = "TrustedExperts";
    incident.timeline.push({ event: "Escalation Triggered", actor: "Patch AI", timestamp: new Date() });
  } else if (action === "resolve" && incident.status !== "Resolved") {
    incident.status = "Resolved";
    incident.resolvedAt = new Date();
    incident.resolutionOwnership = "Patch";
    incident.timeline.push({ event: "Resolution Completed", actor: "Patch", timestamp: new Date() });
  }

  await incident.save();

  return NextResponse.json({
    reply,
    action,
    incidentId: incident._id.toString(),
    incidentRef: incident.incidentId,
    status: incident.status,
  });
}
