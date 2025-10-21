import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, editTodo } from "../todosSlice";

export default function Todo({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(todo.description);

  const handleEdit = () => {
    if (isEditing && newDesc.trim() !== "") {
      dispatch(editTodo({ id: todo.id, description: newDesc }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div style={{ margin: "5px 0" }}>
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => dispatch(toggleTodo(todo.id))}
      />
      {isEditing ? (
        <input
          type="text"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
      ) : (
        <span style={{ textDecoration: todo.isDone ? "line-through" : "none" }}>
          {todo.description}
        </span>
      )}
      <button onClick={handleEdit}>{isEditing ? "Sauvegarder" : "Modifier"}</button>
    </div>
  );
}