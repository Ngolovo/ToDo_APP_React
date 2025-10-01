import React, { useState } from "react";
import { useTodoDispatch } from "../context/TodoContext";
import TodoForm from "./todoForm";

export default function TodoItem({ todo }) {
  const dispatch = useTodoDispatch();
  const [editing, setEditing] = useState(false);

  if (editing) {
    return <TodoForm editTodo={todo} onDone={() => setEditing(false)} />;
  }

  return (
    <li className="flex items-start justify-between gap-3 border-b py-2">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
          className="mt-1"
        />
        <div>
          <div className={`text-sm ${todo.completed ? "line-through text-gray-950" : ""}`}>{todo.text}</div>
          <div className="text-xs text-yellow-800">Added: {new Date(todo.createdAt).toLocaleString()}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setEditing(true)} className="text-sm px-2 py-1 bg-yellow-100 rounded">Edit</button>
        <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })} className="text-sm px-2 py-1 bg-red-100 rounded">Delete</button>
      </div>
    </li>
  );
}
