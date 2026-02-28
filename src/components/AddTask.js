import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store";
import { v4 as uuidv4 } from "uuid";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    dispatch(
      addTask({
        id: uuidv4(),
        description: description.trim(),
        isDone: false,
      }),
    );
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      <input
        type="text"
        value={description}
        placeholder="New task description"
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: "80%", padding: "8px" }}
      />
      <button type="submit" style={{ padding: "8px 12px", marginLeft: 8 }}>
        Add
      </button>
    </form>
  );
}

export default AddTask;
