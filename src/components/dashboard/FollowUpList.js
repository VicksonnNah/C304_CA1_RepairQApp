// ===== Member C: items that need a return visit =====
import EmptyState from "../common/EmptyState";
import { outcomeReasons } from "../../data/mockData";
import { formatDate, getCategory } from "../../utils/helpers";

// Turns a reason id such as "part-not-on-hand" into its label
function getReasonLabel(reasonId) {
  const reason = outcomeReasons.find((r) => r.id === reasonId);
  return reason ? reason.label : "Reason not recorded";
}

function FollowUpList({ tickets, events }) {
  return (
    <section className="panel">
      <h2>Return visits needed</h2>
      <p className="hint">
        These items need another visit before they can be fixed.
      </p>

      {tickets.length === 0 ? (
        <EmptyState
          icon="🎉"
          title="No items waiting for parts"
          message="Every repair with an outcome is closed."
        />
      ) : (
        <ul className="followup-list">
          {tickets.map((ticket) => {
            const event = events.find((ev) => ev.id === ticket.eventId);
            const category = getCategory(ticket.categoryId);
            return (
              <li key={ticket.id}>
                <div className="followup-top">
                  <strong>
                    {category.icon} {ticket.itemName}
                  </strong>
                  <span className="muted">{formatDate(event.date)}</span>
                </div>
                <p>
                  {ticket.residentName} · {ticket.contact}
                </p>
                <p className="followup-reason">
                  {getReasonLabel(ticket.outcomeReason)}
                </p>
                {/* The coach saves the part in its own field, so show that rather than the notes */}
                {ticket.partsNeeded && (
                  <p className="followup-part">🔩 {ticket.partsNeeded}</p>
                )}
                {/* Notes are optional, so only show them when the coach wrote some */}
                {ticket.notes && <p className="muted">📝 {ticket.notes}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default FollowUpList;
