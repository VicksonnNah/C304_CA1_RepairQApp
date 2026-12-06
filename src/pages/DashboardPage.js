// ===== Member C: Organiser dashboard =====
import { useState } from "react";
import StatCard from "../components/dashboard/StatCard";
import CategoryBreakdown from "../components/dashboard/CategoryBreakdown";
import FollowUpList from "../components/dashboard/FollowUpList";
import ReasonBreakdown from "../components/dashboard/ReasonBreakdown";
import EventList from "../components/dashboard/EventList";
import EventForm from "../components/dashboard/EventForm";
import { formatDate } from "../utils/helpers";
import "../components/dashboard/dashboard.css";

function DashboardPage({
  events,
  tickets,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
}) {
  const [eventFilter, setEventFilter] = useState("all");

  function handleDeleteEvent(eventId) {
    // If the deleted session was selected in the filter, go back to all sessions
    if (eventFilter === eventId) {
      setEventFilter("all");
    }
    onDeleteEvent(eventId);
  }

  const filteredTickets =
    eventFilter === "all"
      ? tickets
      : tickets.filter((ticket) => ticket.eventId === eventFilter);

  // Add up every figure in one pass over the tickets
  const stats = filteredTickets.reduce(
    (totals, ticket) => {
      totals.registered += 1;
      if (ticket.status === "fixed") {
        totals.fixed += 1;
        totals.kgSaved += ticket.estWeightKg;
      }
      if (ticket.status === "needs-parts") totals.needsParts += 1;
      if (ticket.status === "not-repairable") totals.notRepairable += 1;
      if (ticket.status === "no-show") totals.noShows += 1;
      return totals;
    },
    {
      registered: 0,
      fixed: 0,
      needsParts: 0,
      notRepairable: 0,
      noShows: 0,
      kgSaved: 0,
    }
  );

  const withOutcome = stats.fixed + stats.needsParts + stats.notRepairable;
  const fixRate =
    withOutcome === 0 ? null : Math.round((stats.fixed / withOutcome) * 100);
  const noShowRate =
    stats.registered === 0
      ? 0
      : Math.round((stats.noShows / stats.registered) * 100);

  const needsPartsTickets = filteredTickets.filter(
    (ticket) => ticket.status === "needs-parts"
  );

  return (
    <div className="dashboard-page">
      <div className="page-heading page-heading-row">
        <div>
          <h1>Organiser dashboard</h1>
          <p>See how sessions are going and plan the next one.</p>
        </div>
        <div className="field">
          <label htmlFor="dashboard-event">Show figures for</label>
          <select
            id="dashboard-event"
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
          >
            <option value="all">All sessions</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {formatDate(event.date)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard
          label="Items registered"
          value={stats.registered}
          hint={`${withOutcome} with an outcome so far`}
        />
        <StatCard
          label="Fix rate"
          value={fixRate === null ? "—" : `${fixRate}%`}
          hint={
            fixRate === null
              ? "No outcomes recorded yet"
              : `${stats.fixed} of ${withOutcome} items fixed`
          }
          tone="success"
        />
        <StatCard
          label="Kept out of the bin"
          value={`${stats.kgSaved.toFixed(1)} kg`}
          hint="Estimated weight of fixed items"
          tone="brand"
        />
        <StatCard
          label="No-shows"
          value={stats.noShows}
          hint={`${noShowRate}% of bookings`}
          tone={noShowRate >= 15 ? "warning" : "neutral"}
        />
      </div>

      <div className="dashboard-columns">
        <div>
          <CategoryBreakdown tickets={filteredTickets} />
          <ReasonBreakdown tickets={filteredTickets} />
        </div>
        <FollowUpList tickets={needsPartsTickets} events={events} />
      </div>

      <section className="panel">
        <h2>Repair sessions</h2>
        <EventList
          events={events}
          tickets={tickets}
          onUpdateEvent={onUpdateEvent}
          onDeleteEvent={handleDeleteEvent}
        />
        <EventForm events={events} onAddEvent={onAddEvent} />
      </section>
    </div>
  );
}

export default DashboardPage;
