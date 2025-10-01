import React from "react";
import { useTodoDispatch, useTodoState } from "../context/TodoContext";

export default function SearchBar() {
  const dispatch = useTodoDispatch();
  const { search } = useTodoState();
  return (
    <input
      value={search}
      onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
      placeholder="Search tasks..."
      className="w-full border rounded px-3 py-2 mb-3"
    />
  );
}
