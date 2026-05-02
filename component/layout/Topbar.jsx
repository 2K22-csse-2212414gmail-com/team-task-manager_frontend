import React from "react";

function Topbar({ user }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="logo-pill">T</div>
        <div>
          <div className="app-title">Team Task Manager</div>
          <div className="app-subtitle">
            Lightweight project & task tracker
          </div>
        </div>
      </div>
      <div className="topbar-right">
        {user && (
          <>
            <span>{user.email}</span>
            <span className="badge-role">{user.role}</span>
          </>
        )}
        <button
          className="topbar-logout"
          onClick={() => {
            localStorage.removeItem("ttm_token");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;