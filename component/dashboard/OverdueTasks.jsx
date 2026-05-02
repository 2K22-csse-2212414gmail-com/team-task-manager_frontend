import React from "react";

function OverdueTasks({ overdue, loading }) {
  return (
    <section className="section">
      <div className="section-title">Overdue tasks</div>
      {loading ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>Loading...</p>
      ) : overdue.length === 0 ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>
          You have no overdue tasks. Nice!
        </p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Due date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {overdue.map((t) => (
                <tr key={t._id}>
                  <td>{t.title}</td>
                  <td>
                    {t.dueDate
                      ? new Date(t.dueDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <span className="badge-status overdue">Overdue</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default OverdueTasks;