import api from "../api/axios";
import type { CreateTaskPayload } from "../types/task.types";

export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};

export const createTask = async (taskData: CreateTaskPayload) => {
  const response = await api.post("/tasks", taskData);
  return response.data;
};

export const deleteTask = async (id: string) => {
  const response = await api.delete(`/tasks/${id}`, {
    headers: {
      "x-delete-auth": "ALLOW_DELETE",
    },
  });

  return response.data;
};
