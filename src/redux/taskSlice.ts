import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTasks, createTask, deleteTask } from "../services/task.service";
import type { Task, CreateTaskPayload } from "../types/task.types";

interface TaskState {
  tasks: Task[];
  loading: boolean;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
};

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",

  async () => {
    const response = await getTasks();

    return response.data;
  },
);

export const addTask = createAsyncThunk(
  "tasks/addTask",

  async (taskData: CreateTaskPayload, { dispatch }) => {
    await createTask(taskData);

    dispatch(fetchTasks());
  },
);

export const removeTask = createAsyncThunk(
  "tasks/removeTask",

  async (id: string, { dispatch }) => {
    await deleteTask(id);

    dispatch(fetchTasks());
  },
);

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default taskSlice.reducer;
