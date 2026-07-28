import type { ReactNode } from "react";

import Header from "./Header.js";
import Sidebar from "./Sidebar.js";
import Content from "./Content.js";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({
  children
}: AppLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="app-main">
        <Header title="POS Management System" />

        <Content>
          {children}
        </Content>
      </div>
    </div>
  );
}
