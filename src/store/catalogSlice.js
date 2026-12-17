
import { createSlice } from "@reduxjs/toolkit";
import { ALL_CATALOG } from "../data/data";

const catalogSlice = createSlice({
  name: "catalog",

  initialState: {
    items: ALL_CATALOG,
    reminders: [],
    myList: [],
  },

  reducers: {
    addItem: (state, action) => {
      const item = action.payload;

      const type = item.type === "movie" ? "movie" : "show";

      const newItem = {
        id: Date.now(),
        title: item.title.trim(),
        type,
        badge: type === "movie" ? "MOVIE" : "SERIES",
        category: item.category || (type === "movie" ? "movie" : "next_watch"),
        rating: item.rating || "8.5 / 10",
        meta: item.meta || "",
        releaseInfo: item.releaseInfo || "",
        description: item.description || "",
        imageUrl: item.imageUrl || "",
      };

      state.items.unshift(newItem);
    },

    updateItem: (state, action) => {
      const { id, ...updates } = action.payload;

      const item = state.items.find((item) => item.id === id);

      if (item) {
        Object.assign(item, updates);

        item.badge = item.type === "movie" ? "MOVIE" : "SERIES";
      }
    },

    deleteItem: (state, action) => {
      const id = action.payload;

      state.items = state.items.filter((item) => item.id !== id);
      state.reminders = state.reminders.filter((item) => item !== id);
      state.myList = state.myList.filter((item) => item !== id);
    },

    toggleReminder: (state, action) => {
      const id = action.payload;

      if (state.reminders.includes(id)) {
        state.reminders = state.reminders.filter((item) => item !== id);
      } else {
        state.reminders.push(id);
      }
    },

    toggleMyList: (state, action) => {
      const id = action.payload;

      if (state.myList.includes(id)) {
        state.myList = state.myList.filter((item) => item !== id);
      } else {
        state.myList.push(id);
      }
    },
  },
});

export const {
  addItem,
  updateItem,
  deleteItem,
  toggleReminder,
  toggleMyList,
} = catalogSlice.actions;

export default catalogSlice.reducer;
