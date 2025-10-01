import React from "react";
import { useTodoState } from "../context/TodoContext";
import TodoItem from "./todoItem";

export default function TodoList() {
  const { todos, filter, search } = useTodoState();

  const filtered = todos
    .filter(t => {
      if (filter === "active") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .filter(t => t.text.toLowerCase().includes((search || "").toLowerCase()));

  if (!filtered.length) {
    return <div className="text-center text-gray-500 py-6">No tasks found.</div>;
  }

  return (
    <ul>
      {filtered.map(t => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}
