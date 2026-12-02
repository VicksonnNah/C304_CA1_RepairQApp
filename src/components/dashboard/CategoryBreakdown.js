// ===== Member C: results for each repair department =====
import { categories } from "../../data/mockData";

function CategoryBreakdown({ tickets }) {
  const rows = categories.map((category) => {
    const categoryTickets = tickets.filter(
      (ticket) => ticket.categoryId === category.id
    );
    const fixed = categoryTickets.filter((t) => t.status === "fixed").length;
    const needsParts = categoryTickets.filter(
      (t) => t.status === "needs-parts"
    ).length;
    const notRepairable = categoryTickets.filter(
      (t) => t.status === "not-repairable"
    ).length;
    const withOutcome = fixed + needsParts + notRepairable;
    const fixRate =
      withOutcome === 0 ? null : Math.round((fixed / withOutcome) * 100);

    return {
      category,
      total: categoryTickets.length,
      fixed,
      needsParts,
      notRepairable,
      fixRate,
    };
  });

  return (
    <section className="panel">
      <h2>By department</h2>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Department</th>
              <th scope="col">Items</th>
              <th scope="col">Fixed</th>
              <th scope="col">Needs parts</th>
              <th scope="col">Not repairable</th>
              <th scope="col">Fix rate</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.category.id}>
                <th scope="row">
                  {row.category.icon} {row.category.name}
                </th>
                <td>{row.total}</td>
                <td>{row.fixed}</td>
                <td>{row.needsParts}</td>
                <td>{row.notRepairable}</td>
                <td>
                  {row.fixRate === null ? (
                    <span className="muted">No outcomes</span>
                  ) : (
                    <div className="rate">
                      <div className="rate-bar">
                        <div
                          className="rate-fill"
                          style={{ width: `${row.fixRate}%` }}
                        />
                      </div>
                      <span>{row.fixRate}%</span>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CategoryBreakdown;
