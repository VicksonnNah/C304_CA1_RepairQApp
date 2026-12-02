// ===== Member B: coach records the result of a repair =====
import { useState } from "react";

const outcomeOptions = [
  {
    value: "fixed",
    label: "Fixed",
    placeholder: "Optional: what did you do? e.g. Replaced the fuse",
  },
  {
    value: "needs-parts",
    label: "Needs parts",
    placeholder: "Which part is needed? e.g. 12V 2A power adapter",
  },
  {
    value: "not-repairable",
    label: "Not repairable",
    placeholder: "Why? e.g. Motor burnt out and the part is no longer sold",
  },
];

function OutcomeForm({ ticketId, onSave, onCancel }) {
  const [outcome, setOutcome] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const selectedOption = outcomeOptions.find(
    (option) => option.value === outcome
  );

  function handleSubmit(e) {
    e.preventDefault();
    if (!outcome) {
      setError("Choose an outcome.");
      return;
    }
    // A note is required when the resident needs to act on it
    if (outcome === "needs-parts" && notes.trim().length < 5) {
      setError("Write down which part is needed so the resident can bring it.");
      return;
    }
    if (outcome === "not-repairable" && notes.trim().length < 5) {
      setError("Give a short reason so the resident understands.");
      return;
    }
    onSave(outcome, notes.trim());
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
              onChange={(e) => {
                setOutcome(e.target.value);
                setError("");
              }}
            />
            {option.label}
          </label>
        ))}
      </fieldset>

      <label htmlFor={`notes-${ticketId}`} className="sr-only">
        Coach notes
      </label>
      <textarea
        id={`notes-${ticketId}`}
        rows="2"
        placeholder={
          selectedOption ? selectedOption.placeholder : "Pick an outcome first"
        }
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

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
