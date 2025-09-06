import React from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>📝 Todo List</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
