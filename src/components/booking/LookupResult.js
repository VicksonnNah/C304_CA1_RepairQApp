// ===== Member A (Raphael): one ticket in the status lookup results =====

import StatusBadge from "../common/StatusBadge";
import { formatDate, getCategory } from "../../utils/helpers";

// A plain-language message for each ticket status
const statusMessages = {
  booked: "You're booked. See you at the session!",
  "checked-in": "Your item is checked in and waiting for a coach.",
  diagnosing: "A coach is looking at your item right now.",
  fixed: "Good news, it's fixed! 🎉",
  "needs-parts":
    "Your item needs a part. Bring it to the next session for a return visit.",
  "not-repairable": "Sorry, the coach couldn't repair this item.",
  "no-show": "This booking was marked as a no-show.",
};

function LookupResult({ ticket, event }) {
  const category = getCategory(ticket.categoryId);

  return (
    <div className="lookup-result">
      <div className="lookup-top">
        <span className="ticket-number">{ticket.id}</span>
        <StatusBadge status={ticket.status} />
      </div>
      <p className="lookup-item">
        {category.icon} {ticket.itemName}
      </p>
      <p className="hint">{formatDate(event.date)}</p>
      <p className="lookup-message">{statusMessages[ticket.status]}</p>
      {ticket.notes && (
        <p className="lookup-notes">Coach's note: {ticket.notes}</p>
      )}
    </div>
  );
}

export default LookupResult;