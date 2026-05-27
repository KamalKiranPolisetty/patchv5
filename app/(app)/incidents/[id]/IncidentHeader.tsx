interface IncidentHeaderProps {
  incidentId: string;
  status: string;
  category: string;
  subCategory: string;
  owner: string;
}

const STATUS_STYLES: Record<string, string> = {
  Open: "bg-blue-100 text-blue-700 border-blue-200",
  "In Progress": "bg-yellow-100 text-yellow-700 border-yellow-200",
  Escalated: "bg-red-100 text-red-700 border-red-200",
  Resolved: "bg-green-100 text-green-700 border-green-200",
};

export default function IncidentHeader({ incidentId, status, category, subCategory, owner }: IncidentHeaderProps) {
  const isEscalated = status === "Escalated";
  return (
    <div
      className={`rounded-xl border p-5 ${isEscalated ? "bg-red-50 border-red-300" : "bg-white border-slate-200"}`}
      data-testid="incident-header"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900" data-testid="incident-header-id">{incidentId}</h1>
          <p className="text-sm text-slate-500 mt-0.5" data-testid="incident-header-category">
            {category && subCategory ? `${category} — ${subCategory}` : "General"}
          </p>
          <p className="text-sm text-slate-500" data-testid="incident-header-owner">Owner: {owner}</p>
        </div>
        <span
          className={`text-sm font-semibold px-3 py-1 rounded-full border ${STATUS_STYLES[status] ?? "bg-slate-100 text-slate-600 border-slate-200"}`}
          data-testid="incident-header-status"
        >
          {isEscalated && "🚨 "}{status}
        </span>
      </div>
    </div>
  );
}
