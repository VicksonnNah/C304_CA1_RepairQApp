// ===== Member B: one item on the board, with the actions for its status =====
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";
import OutcomeForm from "./OutcomeForm";
import {
  coaches,
  outcomeStatuses,
  outcomeReasons,
  statuses,
} from "../../data/mockData";
import { getCategory, getCoachName } from "../../utils/helpers";

function TicketCard({ ticket, onUpdateTicket, busyCoachIds, readOnly }) {
  const [selectedCoachId, setSelectedCoachId] = useState("");
  const [showOutcomeForm, setShowOutcomeForm] = useState(false);
  const [confirmingReopen, setConfirmingReopen] = useState(false);

  const category = getCategory(ticket.categoryId);
  // Only coaches from the item's department can be assigned
  const departmentCoaches = coaches.filter(
    (coach) => coach.categoryId === ticket.categoryId
  );
  const freeCoaches = departmentCoaches.filter(
    (coach) => !busyCoachIds.includes(coach.id)
  );
  const hasOutcome = outcomeStatuses.includes(ticket.status);
  const reason = outcomeReasons.find(
    (option) => option.id === ticket.outcomeReason
  );

  function handleStart() {
    onUpdateTicket(
      ticket.id,
      { status: "diagnosing", coachId: selectedCoachId },
      `${getCoachName(selectedCoachId)} is now working on the ${ticket.itemName.toLowerCase()}`
    );
    setSelectedCoachId("");
  }

  function handleSaveOutcome(outcome) {
    onUpdateTicket(
      ticket.id,
      outcome,
      `Outcome saved for ${ticket.id}: ${statuses[outcome.status].label}`
    );
    setShowOutcomeForm(false);
  }

  function handleReopen() {
    // Clear the old result so the coach records a fresh one
    onUpdateTicket(
      ticket.id,
      { status: "diagnosing", outcomeReason: null, partsNeeded: "" },
      `${ticket.id} reopened`
    );
    setConfirmingReopen(false);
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
      {hasOutcome && reason && (
        <p className="card-reason">⚠️ {reason.label}</p>
      )}
      {hasOutcome && ticket.partsNeeded && (
        <p className="card-reason">🔩 Part: {ticket.partsNeeded}</p>
      )}
      {hasOutcome && ticket.notes && (
        <p className="card-notes">📝 {ticket.notes}</p>
      )}

      {/* Past sessions are read-only, so no action buttons */}
      {!readOnly && (
        <div className="card-actions">
          {ticket.status === "booked" && (
            <>
              <button
                type="button"
                className="btn btn-small btn-primary"
                onClick={() =>
                  onUpdateTicket(
                    ticket.id,
                    { status: "checked-in" },
                    `${ticket.residentName} checked in (${ticket.id})`
                  )
                }
              >
                Check in
              </button>
              <button
                type="button"
                className="btn btn-small btn-ghost"
                onClick={() =>
                  onUpdateTicket(
                    ticket.id,
                    { status: "no-show" },
                    `${ticket.id} marked as no-show`
                  )
                }
              >
                No-show
              </button>
            </>
          )}

          {ticket.status === "checked-in" &&
            (departmentCoaches.length === 0 ? (
              <p className="card-hint">
                No coaches in this department yet. Ask the organiser.
              </p>
            ) : (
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
                  {departmentCoaches.map((coach) => {
                    const isBusy = busyCoachIds.includes(coach.id);
                    return (
                      <option key={coach.id} value={coach.id} disabled={isBusy}>
                        {coach.name}
                        {isBusy ? " (busy)" : ""}
                      </option>
                    );
                  })}
                </select>
                <button
                  type="button"
                  className="btn btn-small btn-primary"
                  disabled={!selectedCoachId}
                  onClick={handleStart}
                >
                  Start
                </button>
                {freeCoaches.length === 0 && (
                  <p className="card-hint">
                    All {category.name.toLowerCase()} coaches are busy.
                  </p>
                )}
              </>
            ))}

          {ticket.status === "diagnosing" && !showOutcomeForm && (
            <button
              type="button"
              className="btn btn-small btn-primary"
              onClick={() => setShowOutcomeForm(true)}
            >
              Record outcome
            </button>
          )}

          {hasOutcome && !confirmingReopen && (
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() => setConfirmingReopen(true)}
            >
              Reopen
            </button>
          )}

          {/* Ask before reopening, so a stray click doesn't undo a result */}
          {hasOutcome && confirmingReopen && (
            <div className="confirm-box">
              <p>Reopen this item? The outcome will be cleared.</p>
              <button
                type="button"
                className="btn btn-small btn-primary"
                onClick={handleReopen}
              >
                Yes, reopen
              </button>
              <button
                type="button"
                className="btn btn-small btn-ghost"
                onClick={() => setConfirmingReopen(false)}
              >
                Keep outcome
              </button>
            </div>
          )}

          {ticket.status === "no-show" && (
            <button
              type="button"
              className="btn btn-small btn-ghost"
              onClick={() =>
                onUpdateTicket(
                  ticket.id,
                  { status: "booked" },
                  `No-show undone for ${ticket.id}`
                )
              }
            >
              Undo no-show
            </button>
          )}
        </div>
      )}

      {showOutcomeForm && !readOnly && (
        <OutcomeForm
          ticketId={ticket.id}
          initialNotes={ticket.notes || ""}
          onSave={handleSaveOutcome}
          onCancel={() => setShowOutcomeForm(false)}
        />
      )}
    </li>
  );
}

export default TicketCard;
