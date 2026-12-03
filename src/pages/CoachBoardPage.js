// ===== Member B: Coach station board =====
import { useState } from "react";
import BoardFilters from "../components/coach/BoardFilters";
import StatusColumn from "../components/coach/StatusColumn";
import EmptyState from "../components/common/EmptyState";
import Toast from "../components/common/Toast";
import { coaches } from "../data/mockData";
import { formatDate } from "../utils/helpers";
import "../components/coach/coach.css";

// Each column shows tickets with one or more statuses
const columns = [
  {
    id: "waiting",
    title: "Waiting for check-in",
    statuses: ["booked"],
    emptyMessage: "Everyone has arrived.",
  },
  {
    id: "checked-in",
    title: "Checked in",
    statuses: ["checked-in"],
    emptyMessage: "No items waiting for a coach.",
  },
  {
    id: "diagnosing",
    title: "At a station",
    statuses: ["diagnosing"],
    emptyMessage: "No coach is working on an item.",
  },
  {
    id: "done",
    title: "Outcome recorded",
    statuses: ["fixed", "needs-parts", "not-repairable"],
    emptyMessage: "No outcomes yet.",
  },
];

function CoachBoardPage({ events, tickets, onUpdateTicket }) {
  // Sessions that haven't opened registration have no items yet
  const boardEvents = events.filter((event) => event.status !== "upcoming");
  const openEvent = boardEvents.find((event) => event.status === "open");
  const defaultEventId = openEvent
    ? openEvent.id
    : boardEvents.length > 0
    ? boardEvents[boardEvents.length - 1].id
    : "";

  const [eventId, setEventId] = useState(defaultEventId);
  const [categoryId, setCategoryId] = useState("all");
  const [coachId, setCoachId] = useState("all");
  const [search, setSearch] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // Update the ticket in App, then show a confirmation message
  function handleUpdateTicket(ticketId, changes, message) {
    onUpdateTicket(ticketId, changes);
    setToastMessage(message);
  }

  const selectedEvent = events.find((event) => event.id === eventId);
  const eventTickets = tickets.filter((ticket) => ticket.eventId === eventId);
  // Completed sessions are history, so coaches can look but not change them
  const readOnly = selectedEvent && selectedEvent.status === "completed";

  // A coach working on an item can't be assigned a second one
  const busyCoachIds = eventTickets
    .filter((ticket) => ticket.status === "diagnosing")
    .map((ticket) => ticket.coachId);

  const selectedCoach = coaches.find((coach) => coach.id === coachId);

  const searchText = search.trim().toLowerCase();
  const visibleTickets = eventTickets.filter((ticket) => {
    const matchesCategory =
      categoryId === "all" || ticket.categoryId === categoryId;
    const matchesSearch =
      searchText === "" ||
      ticket.id.toLowerCase().includes(searchText) ||
      ticket.residentName.toLowerCase().includes(searchText) ||
      ticket.itemName.toLowerCase().includes(searchText);
    // A coach sees their own items, plus unassigned items in their department
    const matchesCoach =
      coachId === "all" ||
      ticket.coachId === coachId ||
      (!ticket.coachId && ticket.categoryId === selectedCoach.categoryId);
    return matchesCategory && matchesSearch && matchesCoach;
  });

  const noShowTickets = visibleTickets.filter(
    (ticket) => ticket.status === "no-show"
  );
  const finishedCount = eventTickets.filter((ticket) =>
    ["fixed", "needs-parts", "not-repairable", "no-show"].includes(
      ticket.status
    )
  ).length;

  return (
    <div className="coach-page">
      <div className="page-heading">
        <h1>Station board</h1>
        <p>
          Check residents in, assign a coach and record what happened to each
          item.
        </p>
      </div>

      <BoardFilters
        events={boardEvents}
        eventId={eventId}
        onEventChange={setEventId}
        categoryId={categoryId}
        onCategoryChange={setCategoryId}
        coachId={coachId}
        onCoachChange={setCoachId}
        search={search}
        onSearchChange={setSearch}
      />

      {readOnly && (
        <p className="alert alert-info">
          This session is completed, so the board is read-only.
        </p>
      )}

      {selectedEvent && eventTickets.length > 0 && (
        <div className="board-summary">
          <span>{formatDate(selectedEvent.date)}</span>
          <span>
            {finishedCount} of {eventTickets.length} items done
          </span>
          <div
            className="progress"
            role="progressbar"
            aria-valuenow={finishedCount}
            aria-valuemin="0"
            aria-valuemax={eventTickets.length}
          >
            <div
              className="progress-fill"
              style={{
                width: `${(finishedCount / eventTickets.length) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {eventTickets.length === 0 ? (
        <EmptyState
          icon="🧰"
          title="No items booked for this session yet"
          message="Items appear here as residents book."
        />
      ) : visibleTickets.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No matching items"
          message="Try a different department, coach or search term."
        />
      ) : (
        <>
          <div className="board">
            {columns.map((column) => (
              <StatusColumn
                key={column.id}
                title={column.title}
                emptyMessage={column.emptyMessage}
                tickets={visibleTickets.filter((ticket) =>
                  column.statuses.includes(ticket.status)
                )}
                onUpdateTicket={handleUpdateTicket}
                busyCoachIds={busyCoachIds}
                readOnly={readOnly}
              />
            ))}
          </div>

          {noShowTickets.length > 0 && (
            <StatusColumn
              title="No-shows"
              emptyMessage=""
              tickets={noShowTickets}
              onUpdateTicket={handleUpdateTicket}
              busyCoachIds={busyCoachIds}
              readOnly={readOnly}
              wide
            />
          )}
        </>
      )}

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage("")} />
      )}
    </div>
  );
}

export default CoachBoardPage;
