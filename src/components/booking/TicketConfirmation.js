// ===== Member A (Raphael): shown after a successful booking =====
import { formatDate, getCategory } from "../../utils/helpers";

// What to bring, depending on the repair department
const tips = {
  electrical: "Bring the charger, power adapter or remote if it has one.",
  fabric: "Please wash the item before the session.",
  home: "Bring any loose screws or broken pieces in a bag.",
  dismantling: "Remove personal data and take out batteries if you can.",
};

function TicketConfirmation({ tickets, event, onDone }) {
  return (
    <section className="panel confirmation">
      <span className="confirm-icon" aria-hidden="true">
        ✅
      </span>
      <h1>You're booked!</h1>
      <p>
        {formatDate(event.date)}, {event.startTime}–{event.endTime}
        <br />
        {event.venue}
      </p>

      <ul className="ticket-list">
        {tickets.map((ticket) => {
          const category = getCategory(ticket.categoryId);
          return (
            <li key={ticket.id} className="ticket-stub">
              <span className="ticket-number">{ticket.id}</span>
              <span className="ticket-item">
                {category.icon} {ticket.itemName}
              </span>
              <small>{category.name}</small>
              <p className="tip">💡 {tips[ticket.categoryId]}</p>
            </li>
          );
        })}
      </ul>

      <p className="hint">
        Save your ticket number{tickets.length > 1 ? "s" : ""}. You can use{" "}
        {tickets.length > 1 ? "them" : "it"} to check your repair status on
        the booking page.
      </p>
      <button type="button" className="btn btn-primary" onClick={onDone}>
        Done
      </button>
    </section>
  );
}

export default TicketConfirmation;
