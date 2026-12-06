// ===== Member C: why items were not fixed, most common reason first =====
import EmptyState from "../common/EmptyState";
import { outcomeReasons } from "../../data/mockData";

function ReasonBreakdown({ tickets }) {
  // Count how many tickets have each reason, e.g. { "part-not-on-hand": 3, "too-worn": 1 }
  const counts = tickets.reduce((totals, ticket) => {
    if (ticket.outcomeReason) {
      totals[ticket.outcomeReason] = (totals[ticket.outcomeReason] || 0) + 1;
    }
    return totals;
  }, {});

  // Keep only the reasons that happened, then sort the biggest first
  const rows = outcomeReasons
    .filter((reason) => counts[reason.id] > 0)
    .map((reason) => ({ ...reason, count: counts[reason.id] }))
    .sort((a, b) => b.count - a.count);

  const totalNotFixed = rows.reduce((sum, row) => sum + row.count, 0);

  return (
    <section className="panel">
      <h2>Why items weren't fixed</h2>
      <p className="hint">
        Helps organisers decide what to stock or bring to the next session.
      </p>

      {rows.length === 0 ? (
        <EmptyState
          icon="🛠️"
          title="No unfixed items"
          message="Reasons appear here when a coach records Needs parts or Not repairable."
        />
      ) : (
        <ul className="reason-list">
          {rows.map((row) => (
            <li key={row.id}>
              <div className="reason-top">
                <span>{row.label}</span>
                <strong>{row.count}</strong>
              </div>
              <div className="reason-bar">
                <div
                  className={
                    row.outcome === "needs-parts"
                      ? "reason-fill fill-parts"
                      : "reason-fill fill-not-repairable"
                  }
                  style={{ width: `${(row.count / totalNotFixed) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      {rows.length > 0 && (
        <p className="reason-legend">
          <span>
            <span className="legend-dot fill-parts" />
            Needs a return visit
          </span>
          <span>
            <span className="legend-dot fill-not-repairable" />
            Not repairable
          </span>
        </p>
      )}
    </section>
  );
}

export default ReasonBreakdown;
