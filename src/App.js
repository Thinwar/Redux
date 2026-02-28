import React, { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  const [filter, setFilter] = useState("all");

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h1>Redux ToDo Application</h1>
      <AddTask />
      <div style={{ marginTop: 20 }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("done")}>Done</button>
        <button onClick={() => setFilter("not")}>Not Done</button>
      </div>
      <ListTask filter={filter} />
    </div>
  );
}

export default App;
