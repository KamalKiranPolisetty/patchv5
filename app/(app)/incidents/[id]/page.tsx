import { notFound, redirect } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import { Incident } from "@/models/Incident";
import { DocumentModel } from "@/models/Document";
import { getSession } from "@/lib/session";
import IncidentHeader from "./IncidentHeader";
import IncidentTimeline from "./IncidentTimeline";
import ConversationHistory from "./ConversationHistory";
import DetailsPanel from "./DetailsPanel";
import DocumentList from "./DocumentList";
import FeedbackForm from "./FeedbackForm";

export default async function IncidentPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session.userId) redirect("/login");

  const { id } = await params;
  await connectDB();

  const incident = await Incident.findById(id).lean();
  if (!incident) notFound();

  const docs = await DocumentModel.find({ _id: { $in: incident.associatedDocuments } }).lean();

  const serialized = JSON.parse(JSON.stringify(incident));
  const serializedDocs = JSON.parse(JSON.stringify(docs));

  return (
    <div
      className={`max-w-4xl mx-auto w-full px-4 py-8 flex flex-col gap-5 ${incident.status === "Escalated" ? "bg-red-50" : ""}`}
      data-testid="incident-page"
    >
      <IncidentHeader
        incidentId={serialized.incidentId}
        status={serialized.status}
        category={serialized.category}
        subCategory={serialized.subCategory}
        owner={session.name ?? session.email ?? "Unknown"}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 flex flex-col gap-5">
          <ConversationHistory messages={serialized.conversationHistory} />

          {incident.status === "Resolved" && (
            <div
              className="border border-slate-200 bg-slate-50 rounded-xl p-4 text-center text-sm text-slate-500"
              data-testid="resolved-incident-message"
            >
              This incident is resolved.
            </div>
          )}

          {incident.status === "Resolved" && (
            <FeedbackForm
              incidentId={id}
              existingRating={serialized.feedbackRating}
              existingComments={serialized.feedbackComments}
            />
          )}
        </div>

        <div className="flex flex-col gap-5">
          <DetailsPanel
            priority={serialized.priority}
            urgency={serialized.urgency}
            impact={serialized.impact}
            category={serialized.category}
            subCategory={serialized.subCategory}
            status={serialized.status}
            createdAt={serialized.createdAt}
            resolvedAt={serialized.resolvedAt}
            escalatedAt={serialized.escalatedAt}
            resolutionOwnership={serialized.resolutionOwnership}
          />
          <IncidentTimeline events={serialized.timeline} />
          <DocumentList documents={serializedDocs} />
        </div>
      </div>
    </div>
  );
}
