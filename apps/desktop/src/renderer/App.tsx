import AppLayout from "./layout/AppLayout.js";
import { Dashboard } from "./features/dashboard/index.js";

export default function App() {
  return (
    <AppLayout>
      <Dashboard />
    </AppLayout>
  );
}
