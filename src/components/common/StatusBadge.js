import { statuses, eventStatuses } from "../../data/mockData";

// Coloured label for a ticket status, or an event status when type="event"
function StatusBadge({ status, type = "ticket" }) {
  const info = type === "event" ? eventStatuses[status] : statuses[status];
  return <span className={`badge badge-${info.tone}`}>{info.label}</span>;
}

export default StatusBadge;
