import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../redux/taskSlice";
import TaskForm from "../components/TaskForm";

const createTestStore = () =>
  configureStore({
    reducer: {
      task: taskReducer,
    },
  });

describe("TaskForm Component", () => {
  it("should render form fields", () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <TaskForm />
      </Provider>,
    );

    expect(screen.getByPlaceholderText("Title")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Description")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Create Task",
      }),
    ).toBeInTheDocument();
  });

  it("should update input values", () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <TaskForm />
      </Provider>,
    );

    const titleInput = screen.getByPlaceholderText("Title");

    fireEvent.change(titleInput, {
      target: {
        value: "Learn Redux",
      },
    });

    expect(titleInput).toHaveValue("Learn Redux");
  });
});
