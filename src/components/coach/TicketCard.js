// ===== Member B: one item on the board, with the actions for its status =====
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";
import OutcomeForm from "./OutcomeForm";
import { coaches, outcomeStatuses } from "../../data/mockData";
import { getCategory, getCoachName } from "../../utils/helpers";

function TicketCard({ ticket, onUpdateTicket }) {
  const [selectedCoachId, setSelectedCoachId] = useState("");
  const [showOutcomeForm, setShowOutcomeForm] = useState(false);

  const category = getCategory(ticket.categoryId);
  // Only coaches from the item's department can be assigned
  const departmentCoaches = coaches.filter(
    (coach) => coach.categoryId === ticket.categoryId
  );
  const hasOutcome = outcomeStatuses.includes(ticket.status);

  function handleStart() {
    onUpdateTicket(ticket.id, {
      status: "diagnosing",
      coachId: selectedCoachId,
    });
  }

  function handleSaveOutcome(status, notes) {
    onUpdateTicket(ticket.id, { status, notes });
    setShowOutcomeForm(false);
  }

  return (
    <li className={`ticket-card status-${ticket.status}`}>
      <div className="card-top">
        <span className="ticket-id">{ticket.id}</span>
        <StatusBadge status={ticket.status} />
      </div>

      <h3>
        {category.icon} {ticket.itemName}
      </h3>
      <p className="card-owner">
        {ticket.residentName} · ~{ticket.estWeightKg} kg
      </p>
      <p className="card-fault">“{ticket.faultDescription}”</p>

      {ticket.coachId && (
        <p className="card-coach">👤 {getCoachName(ticket.coachId)}</p>
      )}
      {hasOutcome && ticket.notes && (
        <p className="card-notes">📝 {ticket.notes}</p>
      )}

      <div className="card-actions">
        {ticket.status === "booked" && (
          <>
            <button
              type="button"
              className="btn btn-small btn-primary"
              onClick={() => onUpdateTicket(ticket.id, { status: "checked-in" })}
            >
              Check in
            </button>
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => onUpdateTicket(ticket.id, { status: "no-show" })}
            >
              No-show
            </button>
          </>
        )}

        {ticket.status === "checked-in" && (
          <>
            <label htmlFor={`coach-${ticket.id}`} className="sr-only">
              Assign a coach
            </label>
            <select
              id={`coach-${ticket.id}`}
              className="select-small"
              value={selectedCoachId}
              onChange={(e) => setSelectedCoachId(e.target.value)}
            >
              <option value="">Assign a coach…</option>
              {departmentCoaches.map((coach) => (
                <option key={coach.id} value={coach.id}>
                  {coach.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-small btn-primary"
              disabled={!selectedCoachId}
              onClick={handleStart}
            >
              Start
            </button>
          </>
        )}

        {ticket.status === "diagnosing" && !showOutcomeForm && (
          <button
            type="button"
            className="btn btn-small btn-primary"
            onClick={() => setShowOutcomeForm(true)}
          >
            Record outcome
          </button>
        )}

        {hasOutcome && (
          <button
            type="button"
            className="btn btn-small btn-ghost"
            onClick={() => onUpdateTicket(ticket.id, { status: "diagnosing" })}
          >
            Reopen
          </button>
        )}

        {ticket.status === "no-show" && (
          <button
            type="button"
            className="btn btn-small btn-ghost"
            onClick={() => onUpdateTicket(ticket.id, { status: "booked" })}
          >
            Undo no-show
          </button>
        )}
      </div>

      {showOutcomeForm && (
        <OutcomeForm
          ticketId={ticket.id}
          onSave={handleSaveOutcome}
          onCancel={() => setShowOutcomeForm(false)}
        />
      )}
    </li>
  );
}

export default TicketCard;
