import React from "react";

function TaskStatusBadge({ status }) {
  const s = status || "TODO";
  const cls =
    s === "DONE"
      ? "badge-status done"
      : s === "IN_PROGRESS"
      ? "badge-status in-progress"
      : "badge-status todo";

  return <span className={cls}>{s.replace("_", " ")}</span>;
}

export default TaskStatusBadge;