import React from "react";
import Topbar from "./Topbar";
import SidebarNav from "./SidebarNav";

function AppShell({ user, title, subtitle, children }) {
  return (
    <div className="page-root">
      <Topbar user={user} />
      <div className="shell">
        <SidebarNav />
        <main className="content">
          <div className="content-header">
            <div>
              <h2>{title}</h2>
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;