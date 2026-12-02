// ===== Member C: items waiting for parts (return visits) =====
import EmptyState from "../common/EmptyState";
import { formatDate, getCategory } from "../../utils/helpers";

function FollowUpList({ tickets, events }) {
  return (
    <section className="panel">
      <h2>Return visits needed</h2>
      <p className="hint">
        These residents need a part before their item can be fixed.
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
                <p className="followup-part">🔩 {ticket.notes}</p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default FollowUpList;
