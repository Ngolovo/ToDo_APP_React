import React, { useState } from "react";
import { useTodoDispatch } from "../context/TodoContext";

export default function AuthForm() {
  const [name, setName] = useState("");
  const dispatch = useTodoDispatch();

  const login = () => {
    if (!name.trim()) return alert("Enter a username");
    dispatch({ type: "LOGIN", payload: { username: name.trim() } });
    setName("");
  };

  return (
    <div className="flex gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="username"
        className="border px-2 py-1 rounded"
      />
      <button onClick={login} className="bg-blue-500 text-white px-3 py-1 rounded">
        Sign in
      </button>
    </div>
  );
}
