import React, { useEffect, useState } from "react";
import AppShell from "../component/layout/AppShell";
import { fetchProjects, createProject } from "../api/projectApi";
import CreateProjectForm from "../component/projects/CreateProjectForm";
import ProjectList from "../component/projects/ProjectList";

function Projects({ user }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [error, setError] = useState("");

  const loadProjects = () => {
    setLoading(true);
    fetchProjects()
      .then((res) => setProjects(res.data.projects || []))
      .catch((err) => {
        console.error("Failed to load projects", err);
        setError("Failed to load projects");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setCreating(true);
    setError("");

    try {
      await createProject(form);
      setForm({ name: "", description: "" });
      loadProjects();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Failed to create project. Only admins can create."
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <AppShell user={user} title="Projects" subtitle="Projects & teams.">
      <CreateProjectForm
        user={user}
        form={form}
        creating={creating}
        error={error}
        onChange={handleChange}
        onSubmit={handleCreate}
      />
      <ProjectList projects={projects} loading={loading} />
    </AppShell>
  );
}

export default Projects;