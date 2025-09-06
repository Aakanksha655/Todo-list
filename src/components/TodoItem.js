import React from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, removeTodo } from "../redux/todoSlice";
import "./TodoApp.css";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <li style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
      <span
        onClick={() => dispatch(toggleTodo(todo.id))}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
          flex: 1,
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => dispatch(removeTodo(todo.id))}
        style={{ marginLeft: "10px", color: "red" }}
      >
        ❌
      </button>
    </li>
  );
};

export default TodoItem;
