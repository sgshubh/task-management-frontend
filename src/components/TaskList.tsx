import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { removeTask } from "../redux/taskSlice";

const TaskList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { tasks, loading } = useSelector((state: RootState) => state.task);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Task List
      </h2>

      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              Priority: <span className="priority">{task.priority}</span>
            </p>

            <p>
              Status: <span className="status">{task.status}</span>
            </p>

            <button
              className="delete-btn"
              onClick={() => dispatch(removeTask(task.id))}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
