// ===== Member A (Raphael): Residents check the status of their repairs =====
import TicketLookup from "../components/booking/TicketLookup";
import "../components/booking/booking.css";

function StatusPage({ tickets, events }) {
  return (
    <div className="status-page">
      <TicketLookup tickets={tickets} events={events} />
    </div>
  );
}

export default StatusPage;