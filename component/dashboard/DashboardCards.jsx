import React from "react";

function DashboardCards({ counts, total }) {
  return (
    <div className="kpi-grid">
      <div className="card">
        <div className="card-label">Total tasks</div>
        <div className="card-value">{total}</div>
        <div className="card-chip">Assigned to you</div>
      </div>
      <div className="card">
        <div className="card-label">Todo</div>
        <div className="card-value">{counts.TODO}</div>
      </div>
      <div className="card">
        <div className="card-label">In progress</div>
        <div className="card-value">{counts.IN_PROGRESS}</div>
      </div>
      <div className="card">
        <div className="card-label">Completed</div>
        <div className="card-value">{counts.DONE}</div>
      </div>
    </div>
  );
}

export default DashboardCards;