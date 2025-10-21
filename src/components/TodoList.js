import React, { useState } from "react";
import { useSelector } from "react-redux";
import Todo from "./Todo";

export default function TodoList() {
  const todos = useSelector((state) => state.todos.items);
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "notDone") return !t.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => setFilter("all")}>Tous</button>
        <button onClick={() => setFilter("done")}>Effectués</button>
        <button onClick={() => setFilter("notDone")}>Non effectués</button>
      </div>
      {filteredTodos.map((todo) => (
        <Todo key={todo.id} todo={todo} />
      ))}
    </div>
  );
}