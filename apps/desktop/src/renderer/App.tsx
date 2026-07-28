import AppLayout from "./layout/AppLayout.js";

export default function App() {
  return (
    <AppLayout>
      <section className="dashboard-card">
        <h2>
          Welcome to POS Management System
        </h2>

        <p>
          Desktop application foundation is ready.
        </p>

        <div className="dashboard-status">
          <span>
            System Status
          </span>

          <strong>
            Online
          </strong>
        </div>
      </section>
    </AppLayout>
  );
}
