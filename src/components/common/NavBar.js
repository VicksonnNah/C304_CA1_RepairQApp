// One link per page, labelled with the user role it is for
const links = [
  { id: "book", role: "Residents", label: "Book a repair" },
  { id: "status", role: "Residents", label: "Check status" },
  { id: "coach", role: "Coaches", label: "Station board" },
  { id: "dashboard", role: "Organisers", label: "Dashboard" },
];

function NavBar({ page, onNavigate }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          RQ
        </span>
        <div>
          <strong>RepairQ</strong>
          <small>Community repair sessions</small>
        </div>
      </div>

      <nav aria-label="Main">
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className={page === link.id ? "nav-link active" : "nav-link"}
                aria-current={page === link.id ? "page" : undefined}
                onClick={() => onNavigate(link.id)}
              >
                <small>{link.role}</small>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
