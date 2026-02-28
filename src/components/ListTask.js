import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask({ filter }) {
  const tasks = useSelector((state) => state.tasks);

  const filtered = tasks.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "not") return !t.isDone;
    return true;
  });

  if (filtered.length === 0) {
    return <p style={{ marginTop: 20 }}>No tasks to show.</p>;
  }

  return (
    <div style={{ marginTop: 20 }}>
      {filtered.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
