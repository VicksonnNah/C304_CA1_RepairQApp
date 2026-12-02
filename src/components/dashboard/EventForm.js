// ===== Member C: organiser schedules a new repair session =====
import { useState } from "react";
import { formatDate } from "../../utils/helpers";

function EventForm({ events, onAddEvent }) {
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("Toa Payoh Central CC, Multi-purpose Hall");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("14:00");
  const [slotsTotal, setSlotsTotal] = useState("16");
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  function validate() {
    const newErrors = {};

    if (!date) {
      newErrors.date = "Pick a date.";
    } else {
      const chosen = new Date(date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen <= today) {
        newErrors.date = "The session must be in the future.";
      } else if (chosen.getDay() !== 0) {
        newErrors.date = "Repair sessions run on Sundays. Please pick a Sunday.";
      } else if (events.some((event) => event.date === date)) {
        newErrors.date = "There is already a session on this date.";
      }
    }

    if (venue.trim().length < 5) {
      newErrors.venue = "Enter the venue (at least 5 characters).";
    }

    // "HH:MM" strings can be compared directly
    if (!startTime || !endTime || endTime <= startTime) {
      newErrors.time = "End time must be after the start time.";
    }

    const slots = Number(slotsTotal);
    if (!Number.isInteger(slots) || slots < 4 || slots > 40) {
      newErrors.slotsTotal = "Slots must be a whole number from 4 to 40.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onAddEvent({
      id: `ev-${date}`,
      date,
      startTime,
      endTime,
      venue: venue.trim(),
      slotsTotal: Number(slotsTotal),
      status: "upcoming",
    });
    setSuccessMessage(
      `Session on ${formatDate(date)} added. Open registration when you're ready.`
    );
    setDate("");
  }

  return (
    <form className="event-form" onSubmit={handleSubmit} noValidate>
      <h3>Schedule a new session</h3>

      {successMessage && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      <div className="event-form-grid">
        <div className="field">
          <label htmlFor="event-date">Date (Sunday)</label>
          <input
            id="event-date"
            type="date"
            value={date}
            className={errors.date ? "invalid" : ""}
            onChange={(e) => setDate(e.target.value)}
          />
          {errors.date && <p className="error">{errors.date}</p>}
        </div>

        <div className="field field-wide">
          <label htmlFor="event-venue">Venue</label>
          <input
            id="event-venue"
            type="text"
            value={venue}
            className={errors.venue ? "invalid" : ""}
            onChange={(e) => setVenue(e.target.value)}
          />
          {errors.venue && <p className="error">{errors.venue}</p>}
        </div>

        <div className="field">
          <label htmlFor="event-start">Start</label>
          <input
            id="event-start"
            type="time"
            value={startTime}
            className={errors.time ? "invalid" : ""}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="event-end">End</label>
          <input
            id="event-end"
            type="time"
            value={endTime}
            className={errors.time ? "invalid" : ""}
            onChange={(e) => setEndTime(e.target.value)}
          />
          {errors.time && <p className="error">{errors.time}</p>}
        </div>

        <div className="field">
          <label htmlFor="event-slots">Slots</label>
          <input
            id="event-slots"
            type="number"
            min="4"
            max="40"
            value={slotsTotal}
            className={errors.slotsTotal ? "invalid" : ""}
            onChange={(e) => setSlotsTotal(e.target.value)}
          />
          {errors.slotsTotal && <p className="error">{errors.slotsTotal}</p>}
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Add session
      </button>
    </form>
  );
}

export default EventForm;
