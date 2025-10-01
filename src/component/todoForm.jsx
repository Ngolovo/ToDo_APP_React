import React, { useState, useEffect } from "react";
import { useTodoDispatch } from "../context/TodoContext";
import { v4 as uuidv4 } from "uuid";

export default function TodoForm({ editTodo = null, onDone }) {
  const dispatch = useTodoDispatch();
  const [text, setText] = useState("");

  useEffect(() => {
    if (editTodo) setText(editTodo.text);
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    if (editTodo) {
      dispatch({ type: "UPDATE", payload: { ...editTodo, text: trimmed } });
      onDone?.();
    } else {
      const todo = {
        id: uuidv4(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      };
      dispatch({ type: "ADD", payload: todo });
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={editTodo ? "Edit task..." : "Add a new task..."}
        className="flex-1 border rounded px-3 py-2"
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        {editTodo ? "Save" : "Add"}
      </button>
      {editTodo && (
        <button
          type="button"
          onClick={() => onDone?.()}
          className="bg-gray-300 px-3 py-2 rounded"
        >
          Cancel
        </button>
      )}
    </form>
  );
}
