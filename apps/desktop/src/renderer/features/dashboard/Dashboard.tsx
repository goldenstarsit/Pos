import {
  SalesSummary,
  InventorySummary,
  CustomerSummary,
  SystemStatus
} from "./widgets/index.js";

export default function Dashboard() {
  return (
    <section className="dashboard-grid">
      <SalesSummary />
      <InventorySummary />
      <CustomerSummary />
      <SystemStatus />
    </section>
  );
}
