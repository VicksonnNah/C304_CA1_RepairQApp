// ===== Member B: session, department, coach and search filters =====
import { categories, coaches } from "../../data/mockData";
import { formatDate } from "../../utils/helpers";

function BoardFilters({
  events,
  eventId,
  onEventChange,
  categoryId,
  onCategoryChange,
  coachId,
  onCoachChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="panel filters">
      <div className="field">
        <label htmlFor="board-event">Session</label>
        <select
          id="board-event"
          value={eventId}
          onChange={(e) => onEventChange(e.target.value)}
        >
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {formatDate(event.date)}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="board-category">Department</label>
        <select
          id="board-category"
          value={categoryId}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All departments</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.icon} {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="board-coach">Show items for</label>
        <select
          id="board-coach"
          value={coachId}
          onChange={(e) => onCoachChange(e.target.value)}
        >
          <option value="all">All coaches</option>
          {coaches.map((coach) => (
            <option key={coach.id} value={coach.id}>
              {coach.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field field-grow">
        <label htmlFor="board-search">Search</label>
        <input
          id="board-search"
          type="search"
          placeholder="Ticket number, resident or item"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export default BoardFilters;
