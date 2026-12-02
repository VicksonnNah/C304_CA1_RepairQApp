// ===== Member A (Raphael): Resident booking page =====
import { useState } from "react";
import EventPicker from "../components/booking/EventPicker";
import BookingForm from "../components/booking/BookingForm";
import TicketConfirmation from "../components/booking/TicketConfirmation";
import TicketLookup from "../components/booking/TicketLookup";
import "../components/booking/booking.css";

function BookingPage({ events, tickets, onBook }) {
  const [selectedEventId, setSelectedEventId] = useState("");
  // Holds the new tickets after a successful booking, null while booking
  const [confirmedTickets, setConfirmedTickets] = useState(null);

  const selectedEvent = events.find((event) => event.id === selectedEventId);

  function handleBook(newTickets) {
    onBook(newTickets);
    setConfirmedTickets(newTickets);
  }

  function handleDone() {
    setConfirmedTickets(null);
    setSelectedEventId("");
  }

  // After booking, show the ticket confirmation instead of the form
  if (confirmedTickets) {
    return (
      <TicketConfirmation
        tickets={confirmedTickets}
        event={selectedEvent}
        onDone={handleDone}
      />
    );
  }

  return (
    <div className="booking-page">
      <div className="page-heading">
        <h1>Book a repair</h1>
        <p>
          Bring up to 2 broken items to a monthly repair session. Volunteer
          coaches will fix them with you, for free.
        </p>
      </div>

      <div className="booking-layout">
        <div className="booking-main">
          <EventPicker
            events={events}
            tickets={tickets}
            selectedEventId={selectedEventId}
            onSelect={setSelectedEventId}
          />

          {selectedEvent ? (
            // key resets the form when a different session is picked
            <BookingForm
              key={selectedEvent.id}
              event={selectedEvent}
              tickets={tickets}
              onBook={handleBook}
            />
          ) : (
            <p className="hint panel-hint">
              Choose a session above to start your booking.
            </p>
          )}
        </div>

        <aside className="booking-side">
          <TicketLookup tickets={tickets} events={events} />
        </aside>
      </div>
    </div>
  );
}

export default BookingPage;
