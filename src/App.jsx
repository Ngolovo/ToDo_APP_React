import React from "react";
import { TodoProvider } from "./context/TodoContext";
import Header from "./component/header";
import TodoForm from "./component/todoForm";
import SearchBar from "./component/searchBar";
import Filters from "./component/filters";
import TodoList from "./component/todoList";
import Footer from "./component/footer";

export default function App() {
  return (
    <TodoProvider>
      <div className=" min-h-screen bg-gray-950 p-6 flex items-start justify-center min-w-screen">
        <div className="min-h-screen bg-gray-400 p-6 rounded-2xl shadow-lg max-w-md">
          <Header />
          <TodoForm />
          <SearchBar />
          <Filters />
          <TodoList />
          <Footer />
        </div>
      </div>
    </TodoProvider>
  );
}
