import React from "react";
import { Link, useLocation } from "react-router-dom";

function SidebarNav() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div>
        <div className="nav-section-label">Overview</div>
        <ul className="nav-list">
          <li className="nav-item">
            <Link
              to="/"
              className={
                "nav-link " + (isActive("/") ? "nav-link-active" : "")
              }
            >
              <span className="icon-dot" />
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/projects"
              className={
                "nav-link " + (isActive("/projects") ? "nav-link-active" : "")
              }
            >
              <span className="icon-dot" />
              <span>Projects</span>
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default SidebarNav;