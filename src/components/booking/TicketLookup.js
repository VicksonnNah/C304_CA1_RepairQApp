// ===== Member A: residents check their repair status with a ticket number =====
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";
import { formatDate, getCategory } from "../../utils/helpers";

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

function TicketLookup({ tickets, events }) {
  const [query, setQuery] = useState("");
  const [searchedId, setSearchedId] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleanQuery = query.trim().toUpperCase();
    if (!cleanQuery) {
      setError("Enter your ticket number, e.g. RQ-1227-001.");
      setSearchedId(null);
      return;
    }
    setError("");
    setSearchedId(cleanQuery);
  }

  // Look the ticket up on every render so the status is always up to date
  const ticket = searchedId
    ? tickets.find((t) => t.id === searchedId)
    : null;
  const event = ticket ? events.find((ev) => ev.id === ticket.eventId) : null;
  const category = ticket ? getCategory(ticket.categoryId) : null;

  return (
    <section className="panel lookup">
      <h2>Check your repair status</h2>
      <form onSubmit={handleSubmit} className="lookup-form" noValidate>
        <label htmlFor="ticket-query" className="sr-only">
          Ticket number
        </label>
        <input
          id="ticket-query"
          type="text"
          placeholder="RQ-1227-001"
          value={query}
          className={error ? "invalid" : ""}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Check
        </button>
      </form>
      {error && <p className="error">{error}</p>}

      {searchedId && !ticket && (
        <p className="alert alert-error">
          No ticket found for "{searchedId}". Check the number on your
          confirmation.
        </p>
      )}

      {ticket && (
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
      )}
    </section>
  );
}

export default TicketLookup;
