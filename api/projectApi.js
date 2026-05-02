// src/api/projectApi.js
import api from "./http";

export const fetchProjects = () => api.get("/projects");
export const createProject = (data) => api.post("/projects", data);
export const fetchProjectById = (id) => api.get(`/projects/${id}`);
export const addProjectMember = (projectId, userId) =>
  api.post(`/projects/${projectId}/members`, { userId });