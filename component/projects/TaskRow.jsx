import React, { useState } from "react";
import TaskStatusBadge from "./TaskStatusBadge";
import { updateTask } from "../../api/taskApi";

function TaskRow({ task, user, onUpdated }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const canEditAll =
    user?.role === "admin" &&
    task.project?.owner === user.id; // only owner in backend, but we just check role frontend

  const isAssignee = task.assignee && task.assignee._id === user?.id;

  const canChangeStatus = canEditAll || isAssignee;

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    if (!canChangeStatus) return;
    setSaving(true);
    setError("");

    try {
      await updateTask(task._id, { status: newStatus });
      onUpdated();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to update status. Check role."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <tr>
      <td>{task.title}</td>
      <td>{task.assignee ? task.assignee.name : "-"}</td>
      <td>
        {task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "-"}
      </td>
      <td>
        <TaskStatusBadge status={task.status} />
      </td>
      <td>
        {canChangeStatus ? (
          <select
            value={task.status}
            onChange={handleStatusChange}
            disabled={saving}
            style={{
              background: "#020617",
              borderRadius: 999,
              border: "1px solid #1f2937",
              color: "#e5e7eb",
              fontSize: 12,
              padding: "4px 8px",
              outline: "none",
            }}
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
        ) : (
          <span style={{ fontSize: 12, color: "#9ca3af" }}>
            No permission
          </span>
        )}
        {error && (
          <div style={{ fontSize: 11, color: "#fca5a5" }}>{error}</div>
        )}
      </td>
    </tr>
  );
}

export default TaskRow;