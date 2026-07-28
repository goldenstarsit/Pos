interface NavigationItem {
  id: string;
  label: string;
}

const navigation: NavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard"
  },
  {
    id: "sales",
    label: "Sales"
  },
  {
    id: "inventory",
    label: "Inventory"
  },
  {
    id: "customers",
    label: "Customers"
  },
  {
    id: "users",
    label: "Users"
  },
  {
    id: "settings",
    label: "Settings"
  }
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="app-logo">
        POS
      </div>

      <div className="app-version">
        Management System
      </div>

      <nav className="app-navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            type="button"
            className="app-navigation-item"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
