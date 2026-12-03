// ===== Member B: coach records the result of a repair =====
import { useState } from "react";
import { outcomeReasons } from "../../data/mockData";

const outcomeOptions = [
  { value: "fixed", label: "Fixed" },
  { value: "needs-parts", label: "Needs parts (return visit)" },
  { value: "not-repairable", label: "Not repairable" },
];

function OutcomeForm({ ticketId, initialNotes, onSave, onCancel }) {
  const [outcome, setOutcome] = useState("");
  const [reason, setReason] = useState("");
  const [partsNeeded, setPartsNeeded] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [errors, setErrors] = useState({});

  // Only show the reasons that belong to the chosen outcome
  const reasonOptions = outcomeReasons.filter(
    (option) => option.outcome === outcome
  );
  const needsReason = outcome === "needs-parts" || outcome === "not-repairable";
  const needsPart = outcome === "needs-parts" && reason === "part-not-on-hand";

  function handleOutcomeChange(value) {
    setOutcome(value);
    // Each outcome has its own reason list, so clear the old choice
    setReason("");
    setPartsNeeded("");
    setErrors({});
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Check every field and collect the error messages
    const newErrors = {};
    let hasErrors = false;
    if (!outcome) {
      newErrors.outcome = "Choose an outcome.";
      hasErrors = true;
    }
    if (needsReason && !reason) {
      newErrors.reason = "Choose why the item was not fixed.";
      hasErrors = true;
    }
    if (needsPart && partsNeeded.trim().length < 3) {
      newErrors.partsNeeded =
        "Write down which part is needed so the resident can bring it.";
      hasErrors = true;
    }

    setErrors(newErrors);
    if (hasErrors) {
      return;
    }
    onSave({
      status: outcome,
      outcomeReason: needsReason ? reason : null,
      partsNeeded: needsPart ? partsNeeded.trim() : "",
      notes: notes.trim(),
    });
  }

  return (
    <form className="outcome-form" onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend>Outcome</legend>
        {outcomeOptions.map((option) => (
          <label key={option.value} className="radio">
            <input
              type="radio"
              name={`outcome-${ticketId}`}
              value={option.value}
              checked={outcome === option.value}
              onChange={(e) => handleOutcomeChange(e.target.value)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      {errors.outcome && (
        <p className="error" role="alert">
          {errors.outcome}
        </p>
      )}

      {/* The reason list only appears when the item was not fixed */}
      {needsReason && (
        <div className="outcome-field">
          <label htmlFor={`reason-${ticketId}`}>Reason</label>
          <select
            id={`reason-${ticketId}`}
            className={errors.reason ? "invalid" : ""}
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setErrors({ ...errors, reason: "" });
            }}
          >
            <option value="">Choose a reason…</option>
            {reasonOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.reason && (
            <p className="error" role="alert">
              {errors.reason}
            </p>
          )}
        </div>
      )}

      {/* The part field only appears when a spare part is the reason */}
      {needsPart && (
        <div className="outcome-field">
          <label htmlFor={`part-${ticketId}`}>Part needed</label>
          <input
            id={`part-${ticketId}`}
            type="text"
            className={errors.partsNeeded ? "invalid" : ""}
            placeholder="e.g. Fan capacitor 1.5uF"
            value={partsNeeded}
            onChange={(e) => {
              setPartsNeeded(e.target.value);
              setErrors({ ...errors, partsNeeded: "" });
            }}
          />
          {errors.partsNeeded && (
            <p className="error" role="alert">
              {errors.partsNeeded}
            </p>
          )}
        </div>
      )}

      <div className="outcome-field">
        <label htmlFor={`notes-${ticketId}`}>Notes (optional)</label>
        <textarea
          id={`notes-${ticketId}`}
          rows="2"
          placeholder="What did you check or do? e.g. Replaced the fuse"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="card-actions">
        <button type="submit" className="btn btn-small btn-primary">
          Save outcome
        </button>
        <button
          type="button"
          className="btn btn-small btn-ghost"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default OutcomeForm;
