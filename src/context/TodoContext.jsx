import React, { createContext, useContext, useReducer, useEffect } from "react";
import { loadTodos, saveTodos } from "../utils/storage";

const TodoStateContext = createContext();
const TodoDispatchContext = createContext();

const initialState = {
  todos: loadTodos() || [],
  filter: "all",   // all | active | completed
  search: "",
  user: null       // simple mock auth: { username }
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };
    case "LOGOUT":
      return { ...state, user: null };
    case "ADD":
      return { ...state, todos: [action.payload, ...state.todos] };
    case "UPDATE":
      return {
        ...state,
        todos: state.todos.map(t => (t.id === action.payload.id ? { ...t, ...action.payload } : t)),
      };
    case "DELETE":
      return { ...state, todos: state.todos.filter(t => t.id !== action.payload) };
    case "TOGGLE":
      return {
        ...state,
        todos: state.todos.map(t => (t.id === action.payload ? { ...t, completed: !t.completed } : t)),
      };
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "LOAD":
      return { ...state, todos: action.payload || [] };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // persist todos
  useEffect(() => {
    saveTodos(state.todos);
  }, [state.todos]);

  return (
    <TodoStateContext.Provider value={state}>
      <TodoDispatchContext.Provider value={dispatch}>{children}</TodoDispatchContext.Provider>
    </TodoStateContext.Provider>
  );
}

export function useTodoState() {
  const ctx = useContext(TodoStateContext);
  if (!ctx) throw new Error("useTodoState must be used inside TodoProvider");
  return ctx;
}
export function useTodoDispatch() {
  const ctx = useContext(TodoDispatchContext);
  if (!ctx) throw new Error("useTodoDispatch must be used inside TodoProvider");
  return ctx;
}
