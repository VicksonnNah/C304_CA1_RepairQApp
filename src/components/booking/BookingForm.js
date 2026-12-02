// ===== Member A (Raphael): booking form with validation and the two-item limit =====
import { useState } from "react";
import ItemFields from "./ItemFields";
import { MAX_ITEMS_PER_RESIDENT } from "../../data/mockData";
import { formatDate, countTicketsForEvent } from "../../utils/helpers";

const emptyItem = {
  itemName: "",
  categoryId: "",
  faultDescription: "",
  estWeightKg: "",
};

// Singapore mobile numbers: 8 digits starting with 8 or 9
const mobilePattern = /^[89]\d{7}$/;

function BookingForm({ event, tickets, onBook }) {
  const [residentName, setResidentName] = useState("");
  const [contact, setContact] = useState("");
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  const slotsLeft = event.slotsTotal - countTicketsForEvent(tickets, event.id);
  const cleanContact = contact.replace(/\s/g, "");
  const isValidContact = mobilePattern.test(cleanContact);

  // How many items this mobile number already booked for this session
  const alreadyBooked = isValidContact
    ? tickets.filter(
        (ticket) =>
          ticket.eventId === event.id && ticket.contact === cleanContact
      ).length
    : 0;

  const maxNewItems = Math.min(
    MAX_ITEMS_PER_RESIDENT - alreadyBooked,
    slotsLeft
  );
  const canAddItem = items.length < maxNewItems;

  function handleItemChange(index, field, value) {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function handleAddItem() {
    setItems((prev) => [...prev, { ...emptyItem }]);
  }

  function handleRemoveItem(index) {
    setItems((prev) => prev.filter((item, i) => i !== index));
  }

  function validate() {
    const newErrors = {};

    if (residentName.trim().length < 2) {
      newErrors.residentName = "Please enter your full name.";
    }

    if (!isValidContact) {
      newErrors.contact =
        "Enter an 8-digit Singapore mobile number starting with 8 or 9.";
    }

    const itemErrors = items.map((item) => {
      const itemError = {};
      if (item.itemName.trim().length < 2) {
        itemError.itemName = "Tell us what the item is.";
      }
      if (!item.categoryId) {
        itemError.categoryId = "Choose the repair department.";
      }
      if (item.faultDescription.trim().length < 15) {
        itemError.faultDescription =
          "Describe the fault in at least 15 characters so the coach can prepare.";
      }
      const weight = Number(item.estWeightKg);
      if (item.estWeightKg === "" || weight <= 0) {
        itemError.estWeightKg = "Enter an estimated weight above 0 kg.";
      } else if (weight > 30) {
        itemError.estWeightKg =
          "Items over 30 kg can't be carried in. Please contact the organisers.";
      }
      return itemError;
    });

    if (itemErrors.some((itemError) => Object.keys(itemError).length > 0)) {
      newErrors.items = itemErrors;
    }

    // The two-item limit counts items already booked with this number
    if (alreadyBooked + items.length > MAX_ITEMS_PER_RESIDENT) {
      newErrors.limit =
        alreadyBooked >= MAX_ITEMS_PER_RESIDENT
          ? `This mobile number already has ${MAX_ITEMS_PER_RESIDENT} items booked for this session, which is the limit per resident.`
          : `This mobile number already has ${alreadyBooked} item booked for this session, so you can add only ${
              MAX_ITEMS_PER_RESIDENT - alreadyBooked
            } more.`;
    } else if (items.length > slotsLeft) {
      newErrors.limit = `Sorry, only ${slotsLeft} slot${
        slotsLeft === 1 ? "" : "s"
      } left for this session.`;
    }

    if (!agreed) {
      newErrors.agreed = "Please tick the box to confirm the session rules.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Ticket numbers look like RQ-1227-010 (session month/day + running number)
    const startNumber = countTicketsForEvent(tickets, event.id);
    const datePart = event.date.slice(5).replace("-", "");

    const newTickets = items.map((item, i) => ({
      id: `RQ-${datePart}-${String(startNumber + i + 1).padStart(3, "0")}`,
      eventId: event.id,
      residentName: residentName.trim(),
      contact: cleanContact,
      itemName: item.itemName.trim(),
      categoryId: item.categoryId,
      faultDescription: item.faultDescription.trim(),
      estWeightKg: Number(item.estWeightKg),
      status: "booked",
      coachId: null,
      notes: "",
    }));

    onBook(newTickets);
  }

  const hasErrors = Object.keys(errors).length > 0;
  const itemErrors = errors.items || [];

  return (
    <form className="panel booking-form" onSubmit={handleSubmit} noValidate>
      <h2>2. Tell us about you and your items</h2>
      <p className="hint">
        Booking for <strong>{formatDate(event.date)}</strong>,{" "}
        {event.startTime}–{event.endTime}
      </p>

      {hasErrors && (
        <div className="alert alert-error" role="alert">
          Please fix the highlighted fields before booking.
        </div>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor="resident-name">Your name</label>
          <input
            id="resident-name"
            type="text"
            placeholder="e.g. Tan Mei Ling"
            value={residentName}
            className={errors.residentName ? "invalid" : ""}
            onChange={(e) => setResidentName(e.target.value)}
          />
          {errors.residentName && (
            <p className="error">{errors.residentName}</p>
          )}
        </div>

        <div className="field">
          <label htmlFor="resident-contact">Mobile number</label>
          <input
            id="resident-contact"
            type="tel"
            placeholder="e.g. 9123 4567"
            value={contact}
            className={errors.contact ? "invalid" : ""}
            onChange={(e) => setContact(e.target.value)}
          />
          {errors.contact && <p className="error">{errors.contact}</p>}
        </div>
      </div>

      {/* Live feedback once a valid number with earlier bookings is typed */}
      {alreadyBooked > 0 && (
        <div className="alert alert-info">
          {alreadyBooked >= MAX_ITEMS_PER_RESIDENT
            ? `This number already has ${alreadyBooked} items booked for this session, the maximum per resident.`
            : `This number already has ${alreadyBooked} item booked for this session. You can add 1 more.`}
        </div>
      )}

      {items.map((item, index) => (
        <ItemFields
          key={index}
          item={item}
          index={index}
          errors={itemErrors[index] || {}}
          canRemove={items.length > 1}
          onChange={handleItemChange}
          onRemove={handleRemoveItem}
        />
      ))}

      {canAddItem ? (
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleAddItem}
        >
          + Add a second item
        </button>
      ) : (
        items.length >= MAX_ITEMS_PER_RESIDENT && (
          <p className="field-help">
            Each resident can bring up to {MAX_ITEMS_PER_RESIDENT} items per
            session.
          </p>
        )
      )}

      {errors.limit && (
        <div className="alert alert-error" role="alert">
          {errors.limit}
        </div>
      )}

      <div className="field checkbox-field">
        <label>
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          I understand repairs are not guaranteed, and I'll stay with my item
          while the coach works on it.
        </label>
        {errors.agreed && <p className="error">{errors.agreed}</p>}
      </div>

      <button type="submit" className="btn btn-primary btn-large">
        Book {items.length} item{items.length > 1 ? "s" : ""}
      </button>
    </form>
  );
}

export default BookingForm;
