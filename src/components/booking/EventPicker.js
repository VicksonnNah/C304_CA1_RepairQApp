// ===== Member A (Raphael): list of sessions a resident can book =====
import EmptyState from "../common/EmptyState";
import { formatDate, countTicketsForEvent } from "../../utils/helpers";

function EventPicker({ events, tickets, selectedEventId, onSelect }) {
  // Completed sessions can't be booked, so they are hidden
  const bookableEvents = events.filter((event) => event.status !== "completed");

  return (
    <section className="panel">
      <h2>1. Choose a session</h2>

      {bookableEvents.length === 0 ? (
        <EmptyState
          icon="📅"
          title="No upcoming sessions"
          message="New sessions are announced every month. Check back soon."
        />
      ) : (
        <div className="event-grid">
          {bookableEvents.map((event) => {
            const slotsLeft =
              event.slotsTotal - countTicketsForEvent(tickets, event.id);
            const canBook = event.status === "open" && slotsLeft > 0;

            let availability;
            if (event.status === "upcoming") {
              availability = "Registration opens soon";
            } else if (event.status === "closed") {
              availability = "Registration closed";
            } else if (slotsLeft <= 0) {
              availability = "Fully booked";
            } else {
              availability = `${slotsLeft} of ${event.slotsTotal} slots left`;
            }

            return (
              <button
                type="button"
                key={event.id}
                className={
                  event.id === selectedEventId
                    ? "event-option selected"
                    : "event-option"
                }
                disabled={!canBook}
                aria-pressed={event.id === selectedEventId}
                onClick={() => onSelect(event.id)}
              >
                <span className="event-date">{formatDate(event.date)}</span>
                <span className="event-meta">
                  {event.startTime}–{event.endTime} · {event.venue}
                </span>
                <span
                  className={canBook ? "availability ok" : "availability none"}
                >
                  {availability}
                </span>
                {canBook && slotsLeft <= 3 && (
                  <span className="availability low">Almost full!</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default EventPicker;
