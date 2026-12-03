// ===== Member B: one column of ticket cards on the board =====
import TicketCard from "./TicketCard";

function StatusColumn({
  title,
  tickets,
  emptyMessage,
  onUpdateTicket,
  busyCoachIds,
  readOnly,
  wide,
}) {
  return (
    <section className={wide ? "board-column wide" : "board-column"}>
      <header className="column-header">
        <h2>{title}</h2>
        <span className="count">{tickets.length}</span>
      </header>

      {tickets.length === 0 ? (
        <p className="column-empty">{emptyMessage}</p>
      ) : (
        <ul className="card-list">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onUpdateTicket={onUpdateTicket}
              busyCoachIds={busyCoachIds}
              readOnly={readOnly}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default StatusColumn;
