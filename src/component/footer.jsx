import React from "react";
import { useTodoState } from "../context/TodoContext";

export default function Footer() {
  const { todos } = useTodoState();
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  return (
    <footer className="text-sm text-gray-600 mt-4">
      {completed}/{total} completed
    </footer>
  );
}
