import { useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store";
import { fetchTasks } from "./redux/taskSlice";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="app-container">
      <h1 className="app-title">Task Management App</h1>

      <TaskForm />
      <TaskList />
    </div>
  );
};

export default App;
