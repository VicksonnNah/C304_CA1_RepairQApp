import { useState } from "react";
import NavBar from "./components/common/NavBar";
import BookingPage from "./pages/BookingPage";
import StatusPage from "./pages/StatusPage";
import CoachBoardPage from "./pages/CoachBoardPage";
import DashboardPage from "./pages/DashboardPage";
import { initialEvents, initialTickets } from "./data/mockData";

// App owns the shared data (events and tickets) and the handlers that change it.
// Pages receive the data and handlers as props.
// React Router is planned for later, so for CA1 the current page is kept in state.
function App() {
  const [page, setPage] = useState("book");
  const [events, setEvents] = useState(initialEvents);
  const [tickets, setTickets] = useState(initialTickets);

  // Member A: residents book one or two items
  function handleBook(newTickets) {
    setTickets((prev) => [...prev, ...newTickets]);
  }

  // Member B: coaches move a ticket through its status lifecycle
  function handleUpdateTicket(ticketId, changes) {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, ...changes } : ticket
      )
    );
  }

  // Member C: organisers add sessions and change their registration status
  function handleAddEvent(newEvent) {
    setEvents((prev) =>
      [...prev, newEvent].sort((a, b) => a.date.localeCompare(b.date))
    );
  }

  function handleUpdateEvent(eventId, changes) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? { ...event, ...changes } : event
      )
    );
  }

  // Member C: organisers remove a session that has no bookings
  function handleDeleteEvent(eventId) {
    setEvents((prev) => prev.filter((event) => event.id !== eventId));
  }

  return (
    <div className="app">
      <NavBar page={page} onNavigate={setPage} />

      <main className="main">
        {page === "book" && (
          <BookingPage events={events} tickets={tickets} onBook={handleBook} />
        )}
        {page === "status" && (
          <StatusPage events={events} tickets={tickets} />
        )}
        {page === "coach" && (
          <CoachBoardPage
            events={events}
            tickets={tickets}
            onUpdateTicket={handleUpdateTicket}
          />
        )}
        {page === "dashboard" && (
          <DashboardPage
            events={events}
            tickets={tickets}
            onAddEvent={handleAddEvent}
            onUpdateEvent={handleUpdateEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        )}
      </main>

      <footer className="site-footer">
        RepairQ · A CA1 prototype inspired by community repair movements in
        Singapore. Mock data only.
      </footer>
    </div>
  );
}

export default App;
