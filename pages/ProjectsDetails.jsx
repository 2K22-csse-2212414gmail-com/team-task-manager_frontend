import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AppShell from "../component/layout/AppShell";
import { fetchProjectById } from "../api/projectApi";
import { fetchTasksForProject } from "../api/taskApi";
import CreateTaskForm from "../component/projects/CreateprojectForm";
import TaskTable from "../component/projects/TaskTable";

function ProjectDetails({ user }) {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loadingProject, setLoadingProject] = useState(true);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState("");

  const loadProject = () => {
    setLoadingProject(true);
    fetchProjectById(id)
      .then((res) => {
        setProject(res.data.project);
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to load project details."
        );
      })
      .finally(() => setLoadingProject(false));
  };

  const loadTasks = () => {
    setLoadingTasks(true);
    fetchTasksForProject(id)
      .then((res) => {
        setTasks(res.data.tasks || []);
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to load tasks for this project."
        );
      })
      .finally(() => setLoadingTasks(false));
  };

  useEffect(() => {
    loadProject();
    loadTasks();
  }, [id]);

  const members = project?.members || [];

  return (
    <AppShell
      user={user}
      title={project ? project.name : "Project details"}
      subtitle={
        project
          ? project.description || "Tasks and team members for this project."
          : "Loading project..."
      }
    >
      {error && (
        <p style={{ color: "#fca5a5", fontSize: 13, marginBottom: 8 }}>
          {error}
        </p>
      )}

      {loadingProject ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>Loading project...</p>
      ) : !project ? (
        <p style={{ fontSize: 13, color: "#9ca3af" }}>
          Project not found or you do not have access.
        </p>
      ) : (
        <>
          {/* Project meta card */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div className="card-label">Owner</div>
                <div className="card-value" style={{ fontSize: 15 }}>
                  {project.owner?.name || "-"}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#9ca3af",
                    marginTop: 2,
                  }}
                >
                  {project.owner?.email}
                </div>
              </div>
              <div>
                <div className="card-label">Members</div>
                <div className="card-value" style={{ fontSize: 15 }}>
                  {members.length}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#9ca3af",
                    marginTop: 2,
                  }}
                >
                  {members.slice(0, 3).map((m) => m.name).join(", ")}
                  {members.length > 3 && "…"}
                </div>
              </div>
            </div>
          </div>

          {/* Create task (admin/owner) */}
          <CreateTaskForm
            projectId={id}
            members={members}
            user={user}
            onCreated={loadTasks}
          />

          {/* Task table */}
          <TaskTable
            tasks={tasks}
            user={user}
            loading={loadingTasks}
            onRefresh={loadTasks}
          />
        </>
      )}
    </AppShell>
  );
}

export default ProjectDetails;