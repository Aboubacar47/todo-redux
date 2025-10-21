import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // liste des tâches
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) {
        todo.isDone = !todo.isDone;
      }
    },
    editTodo: (state, action) => {
      const { id, description } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) {
        todo.description = description;
      }
    },
  },
});

export const { addTodo, toggleTodo, editTodo } = todosSlice.actions;
export default todosSlice.reducer;