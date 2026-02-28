import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, updateTask, deleteTask } from "../store";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [tempDesc, setTempDesc] = useState(task.description);

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleSave = () => {
    if (tempDesc.trim() && tempDesc !== task.description) {
      dispatch(updateTask({ id: task.id, description: tempDesc.trim() }));
    }
    setEditing(false);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: 8,
        background: "#f9f9f9",
        padding: 8,
        borderRadius: 4,
      }}
    >
      <input type="checkbox" checked={task.isDone} onChange={handleToggle} />
      {editing ? (
        <input
          value={tempDesc}
          onChange={(e) => setTempDesc(e.target.value)}
          style={{ flex: 1, marginLeft: 8, padding: 4 }}
        />
      ) : (
        <span
          style={{
            flex: 1,
            marginLeft: 8,
            textDecoration: task.isDone ? "line-through" : "none",
          }}
        >
          {task.description}
        </span>
      )}
      {editing ? (
        <>
          <button onClick={handleSave} style={{ marginLeft: 8 }}>
            Save
          </button>
          <button onClick={() => setEditing(false)} style={{ marginLeft: 4 }}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setEditing(true)} style={{ marginLeft: 8 }}>
            Edit
          </button>
          <button
            onClick={() => dispatch(deleteTask(task.id))}
            style={{ marginLeft: 4 }}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default Task;
