import { render, screen } from "@testing-library/react";

import { Provider } from "react-redux";

import { configureStore } from "@reduxjs/toolkit";

import taskReducer from "../redux/taskSlice";

import TaskList from "../components/TaskList";
import { Priority, Status } from "../types/task.types";

const mockTasks = [
  {
    id: "1",
    title: "Learn React",
    description: "React Basics",
    priority: "HIGH" as Priority,
    status: "TODO" as Status,
  },
];

const createTestStore = () =>
  configureStore({
    reducer: {
      task: taskReducer,
    },

    preloadedState: {
      task: {
        tasks: mockTasks,
        loading: false,
      },
    },
  });

describe("TaskList Component", () => {
  it("should render tasks", () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <TaskList />
      </Provider>,
    );

    expect(screen.getByText("Learn React")).toBeInTheDocument();
    expect(screen.getByText("React Basics")).toBeInTheDocument();
  });
});
