interface TimelineEvent {
  event: string;
  actor: string;
  timestamp: string;
}

interface IncidentTimelineProps {
  events: TimelineEvent[];
}

export default function IncidentTimeline({ events }: IncidentTimelineProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5" data-testid="incident-timeline">
      <h2 className="text-base font-semibold text-slate-800 mb-4" data-testid="timeline-heading">Timeline</h2>
      <ol className="relative border-l border-slate-200 flex flex-col gap-4 ml-3" data-testid="timeline-list">
        {events.map((ev, i) => (
          <li key={i} className="ml-4" data-testid="timeline-event">
            <div className="absolute w-2.5 h-2.5 bg-blue-500 rounded-full -left-1.5 mt-1" />
            <p className="text-sm font-medium text-slate-800" data-testid="timeline-event-name">{ev.event}</p>
            <p className="text-xs text-slate-500" data-testid="timeline-event-meta">
              {ev.actor} · {new Date(ev.timestamp).toLocaleString()}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
