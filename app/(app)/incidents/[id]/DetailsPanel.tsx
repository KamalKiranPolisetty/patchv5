interface DetailsPanelProps {
  priority: number;
  urgency: number;
  impact: number;
  category: string;
  subCategory: string;
  status: string;
  createdAt: string;
  resolvedAt?: string;
  escalatedAt?: string;
  resolutionOwnership?: string;
}

export default function DetailsPanel(props: DetailsPanelProps) {
  const rows: [string, string][] = [
    ["Category", props.category || "—"],
    ["Sub-category", props.subCategory || "—"],
    ["Priority", String(props.priority || "—")],
    ["Urgency", String(props.urgency || "—")],
    ["Impact", String(props.impact || "—")],
    ["Status", props.status],
    ["Created", new Date(props.createdAt).toLocaleString()],
    ...(props.resolvedAt ? [["Resolved", new Date(props.resolvedAt).toLocaleString()] as [string, string]] : []),
    ...(props.escalatedAt ? [["Escalated", new Date(props.escalatedAt).toLocaleString()] as [string, string]] : []),
    ...(props.resolutionOwnership ? [["Resolver", props.resolutionOwnership] as [string, string]] : []),
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5" data-testid="details-panel">
      <h2 className="text-base font-semibold text-slate-800 mb-4" data-testid="details-heading">Details</h2>
      <table className="w-full text-sm" data-testid="details-table">
        <tbody>
          {rows.map(([key, val]) => (
            <tr key={key} className="border-b border-slate-100 last:border-0" data-testid="details-row">
              <td className="py-1.5 text-slate-500 font-medium w-1/2">{key}</td>
              <td className="py-1.5 text-slate-800">{val}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
