import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import "./TodoApp.css";

const TodoList = () => {
  const todos = useSelector((state) => state.todos.todos);

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
