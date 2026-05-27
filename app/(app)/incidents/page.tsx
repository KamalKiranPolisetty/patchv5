import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import { Incident } from "@/models/Incident";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

const STATUS_COLOR: Record<string, string> = {
  Open: "bg-blue-100 text-blue-700",
  "In Progress": "bg-yellow-100 text-yellow-700",
  Escalated: "bg-red-100 text-red-700",
  Resolved: "bg-green-100 text-green-700",
};

export default async function IncidentsPage() {
  const session = await getSession();
  if (!session.userId) redirect("/login");
  await connectDB();
  const incidents = await Incident.find({ userId: session.userId }).sort({ createdAt: -1 }).lean();

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8" data-testid="incidents-page">
      <h1 className="text-2xl font-bold text-slate-900 mb-6" data-testid="incidents-heading">
        My Incidents
      </h1>
      {incidents.length === 0 ? (
        <p className="text-slate-500" data-testid="incidents-empty">No incidents yet.</p>
      ) : (
        <ul className="flex flex-col gap-3" data-testid="incidents-list">
          {incidents.map((inc) => (
            <li key={String(inc._id)} data-testid="incident-list-item">
              <Link
                href={`/incidents/${inc._id}`}
                className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-4 hover:border-blue-300 hover:shadow-sm transition"
                data-testid={`incident-link-${inc.incidentId}`}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-slate-900" data-testid="incident-id">{inc.incidentId}</span>
                  <span className="text-sm text-slate-500">
                    {inc.category ? `${inc.category} — ${inc.subCategory}` : "General"}
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLOR[inc.status] ?? "bg-slate-100 text-slate-700"}`}
                  data-testid="incident-status-badge"
                >
                  {inc.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
