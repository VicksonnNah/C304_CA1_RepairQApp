// ===== Member A (Raphael): Residents check the status of their repairs =====
import TicketLookup from "../components/booking/TicketLookup";
import "../components/booking/booking.css";

function StatusPage({ tickets, events }) {
  return (
    <div className="status-page">
      <div className="page-heading">
        <h1>Check your repair status</h1>
        <p>
          Enter your ticket number or the mobile number you booked with to see
          how your repair is going.
        </p>
      </div>
      <TicketLookup tickets={tickets} events={events} />
    </div>
  );
}

export default StatusPage;