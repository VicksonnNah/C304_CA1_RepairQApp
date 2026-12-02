// ===== Member C: list of sessions with registration controls =====
import StatusBadge from "../common/StatusBadge";
import { formatDate, countTicketsForEvent } from "../../utils/helpers";

// The buttons an organiser sees for each session status
const nextActions = {
  upcoming: [{ label: "Open registration", status: "open" }],
  open: [{ label: "Close registration", status: "closed" }],
  closed: [
    { label: "Reopen", status: "open" },
    { label: "Mark completed", status: "completed" },
  ],
  completed: [],
};

function EventList({ events, tickets, onUpdateEvent }) {
  return (
    <div className="table-scroll">
      <table className="data-table event-table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Time</th>
            <th scope="col">Venue</th>
            <th scope="col">Slots used</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const used = countTicketsForEvent(tickets, event.id);
            const isFull = used >= event.slotsTotal;
            return (
              <tr key={event.id}>
                <th scope="row">{formatDate(event.date)}</th>
                <td>
                  {event.startTime}–{event.endTime}
                </td>
                <td>{event.venue}</td>
                <td>
                  {used} / {event.slotsTotal}
                  {isFull && <span className="badge badge-danger">Full</span>}
                </td>
                <td>
                  <StatusBadge status={event.status} type="event" />
                </td>
                <td>
                  <div className="row-actions">
                    {nextActions[event.status].length === 0 ? (
                      <span className="muted">—</span>
                    ) : (
                      nextActions[event.status].map((action) => (
                        <button
                          type="button"
                          key={action.status}
                          className="btn btn-small btn-ghost"
                          onClick={() =>
                            onUpdateEvent(event.id, { status: action.status })
                          }
                        >
                          {action.label}
                        </button>
                      ))
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default EventList;
