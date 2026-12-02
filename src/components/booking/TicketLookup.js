// ===== Member A (Raphael): residents check their repair status by ticket or mobile number =====
import { useState } from "react";
import LookupResult from "./LookupResult";

// Same rule as BookingForm: 8 digits starting with 8 or 9
const mobilePattern = /^[89]\d{7}$/;

function TicketLookup({ tickets, events }) {
  const [query, setQuery] = useState("");
  // null before the first search, then { type: "ticket" | "mobile", value }
  const [search, setSearch] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!query.trim()) {
      setError("Enter your ticket number or mobile number.");
      setSearch(null);
      return;
    }
    setError("");

    // Mobile numbers are often typed with a space, e.g. "9123 4567"
    const digits = query.replace(/\s/g, "");

    // A valid mobile number searches by contact, anything else by ticket number
    if (mobilePattern.test(digits)) {
      setSearch({ type: "mobile", value: digits });
    } else {
      setSearch({ type: "ticket", value: query.trim().toUpperCase() });
    }
  }

  // Helper: the event (session) a ticket belongs to
  function findEvent(ticket) {
    return events.find((ev) => ev.id === ticket.eventId);
  }

  // Look the tickets up on every render so statuses are always up to date
  let matches = [];
  if (search) {
    // Newest session first, so upcoming bookings show at the top
    matches = tickets.filter((ticket) => {
      if (search.type === "mobile") {
        return ticket.contact === search.value;
      }
      return ticket.id === search.value;
    }).sort((a, b) => {
      return findEvent(b).date.localeCompare(findEvent(a).date);
    });
  }

  return (
    <section className="panel lookup">
      <h2>Check your repair status</h2>

      <form onSubmit={handleSubmit} className="lookup-form" noValidate>
        <label htmlFor="ticket-query" className="sr-only">
          Ticket number or mobile number
        </label>
        <input
          id="ticket-query"
          type="text"
          placeholder="RQ-1227-001 or 9123 4567"
          value={query}
          className={error ? "invalid" : ""}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Check
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {search && matches.length === 0 && (
        <p className="alert alert-error">
          {search.type === "mobile"
            ? `No bookings found for ${search.value}.`
            : `No ticket found for "${search.value}". Check the number on your confirmation.`}
        </p>
      )}

      {/* A mobile number can match several bookings */}
      {search && search.type === "mobile" && matches.length > 0 && (
        <p className="hint">
          {matches.length} booking{matches.length > 1 ? "s" : ""} found
        </p>
      )}

      {matches.map((ticket) => (
        <LookupResult key={ticket.id} ticket={ticket} event={findEvent(ticket)} />
      ))}
    </section>
  );
}

export default TicketLookup;