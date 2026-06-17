const NAV_ITEMS = [
  { icon: '⊞', label: 'Dashboard',    id: 'dashboard',    active: true  },
  { icon: '◈', label: 'Accounts',     id: 'accounts',     active: false },
  { icon: '◉', label: 'Investments',  id: 'investments',  active: false },
  { icon: '⇄', label: 'Transactions', id: 'transactions', active: false },
  { icon: '⊟', label: 'Loans',        id: 'loans',        active: false },
  { icon: '⊙', label: 'Settings',     id: 'settings',     active: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        {/* Brand */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-crest">🏛️</div>
          <div className="sidebar-logo-text">
            <h1>NexaBank</h1>
            <span>Fund &amp; Credit Analyser</span>
          </div>
        </div>

        {/* Nav */}
        <nav>
          <div className="sidebar-section-label">Main Menu</div>
          {NAV_ITEMS.slice(0, 4).map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`nav-item${item.active ? ' active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}

          <div className="sidebar-section-label">Account</div>
          {NAV_ITEMS.slice(4).map(item => (
            <button key={item.id} id={`nav-${item.id}`} className="nav-item">
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User profile */}
        <div className="sidebar-user">
          <div className="user-avatar">NV</div>
          <div className="user-info">
            <h5>Naveen R.</h5>
            <span>Premium Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
