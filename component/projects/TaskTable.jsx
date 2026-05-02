import React from "react";
import TaskRow from "./TaskRow";

function TaskTable({ tasks, user, loading, onRefresh }) {
  return (
    <section className="section">
      <div className="section-title">Tasks</div>
      {loading ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>
          No tasks yet for this project. If you are the owner, create the first
          task to get your team started.
        </p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Assignee</th>
                <th>Due date</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t) => (
                <TaskRow
                  key={t._id}
                  task={t}
                  user={user}
                  onUpdated={onRefresh}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TaskTable;