// src/api/taskApi.js
import api from "./http";

export const fetchTasksForProject = (projectId) =>
  api.get(`/tasks/project/${projectId}`);

export const createTask = (projectId, data) =>
  api.post(`/tasks/project/${projectId}`, data);

export const updateTask = (taskId, data) =>
  api.put(`/tasks/${taskId}`, data);

export const deleteTask = (taskId) =>
  api.delete(`/tasks/${taskId}`);

export const fetchMyTaskStats = () => api.get("/tasks/me/stats");