import React from "react";
import { useTodoDispatch, useTodoState } from "../context/TodoContext";

export default function Filters() {
  const dispatch = useTodoDispatch();
  const { filter, todos } = useTodoState();

  const counts = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return (
    <div className="flex gap-2 text-sm mb-3">
      {["all", "active", "completed"].map(f => (
        <button
          key={f}
          onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
          className={`px-3 py-1 rounded ${filter === f ? "bg-blue-600 text-white" : "bg-gray-100"}`}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
        </button>
      ))}
    </div>
  );
}
