import { createSlice } from "@reduxjs/toolkit";
import { ALL_CATALOG } from "../data/shows";

const CATALOG_KEY = "cinema_app_catalog_items_v2";
const LEGACY_CATALOG_KEY = "cinema_app_catalog_items";
const REMINDERS_KEY = "cinema_app_reminders";
const MY_LIST_KEY = "cinema_app_my_list";

const LEGACY_DEFAULT_IDS = new Set([
  "squid-game",
  "next-1",
  "next-2",
  "next-3",
  "next-4",
  "movie-1",
  "movie-2",
  "movie-3",
  "movie-4",
  "coming-1",
  "coming-2",
  "coming-3",
  "coming-4",
  "stranger-things",
  "wednesday",
  "the-witcher",
  "breaking-bad",
  "money-heist",
  "dune-part-two",
  "inception",
  "interstellar",
  "the-dark-knight",
  "avatar-fire-and-ash",
  "the-last-of-us-s3",
  "black-mirror-s8",
  "the-batman-part-ii",
]);

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadInitialItems() {
  const current = loadFromStorage(CATALOG_KEY, null);
  if (Array.isArray(current) && current.length > 0) {
    return current;
  }
  const legacy = loadFromStorage(LEGACY_CATALOG_KEY, null);
  if (Array.isArray(legacy) && legacy.length > 0) {
    const customItems = legacy.filter(
      (item) => item && !LEGACY_DEFAULT_IDS.has(String(item.id))
    );
    const merged = [...customItems, ...ALL_CATALOG];
    localStorage.setItem(CATALOG_KEY, JSON.stringify(merged));
    return merged;
  }
  return ALL_CATALOG;
}

const initialItems = loadInitialItems();

const catalogSlice = createSlice({
  name: "catalog",
  initialState: {
    items: initialItems,
    reminders: loadFromStorage(REMINDERS_KEY, []),
    myList: loadFromStorage(MY_LIST_KEY, []),
  },
  reducers: {
    addItem: (state, action) => {
      const payload = action.payload;
      const type = payload.type === "movie" ? "movie" : "show";
      const category = payload.category || (type === "movie" ? "movie" : "next_watch");
      const badge = type === "movie" ? "MOVIE" : "SERIES";
      const title = payload.title.trim();
      const subtitle = `${badge}${payload.meta ? ` • ${payload.meta}` : ""}`;
      const newItem = {
        id: `${type}-${Date.now()}`,
        title,
        badge,
        type,
        category,
        rating: payload.rating?.trim() || "8.5 / 10",
        meta:
          payload.meta?.trim() ||
          `${type === "movie" ? "Movie" : "Show"} • 2025`,
        releaseInfo: payload.releaseInfo?.trim() || "",
        description: payload.description?.trim() || "",
        imageUrl:
          payload.imageUrl?.trim() || makePosterSvg(title, subtitle.slice(0, 26)),
      };
      state.items.unshift(newItem);
      localStorage.setItem(CATALOG_KEY, JSON.stringify(state.items));
    },
    updateItem: (state, action) => {
      const { id, ...updates } = action.payload;
      const idx = state.items.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) return;
      const existing = state.items[idx];
      const nextType = updates.type === "movie" || updates.type === "show"
        ? updates.type
        : existing.type;
      const nextTitle = updates.title !== undefined ? updates.title.trim() : existing.title;
      const nextBadge = nextType === "movie" ? "MOVIE" : "SERIES";
      const nextCategory =
        existing.category === "hero" || existing.category === "coming"
          ? existing.category
          : nextType === "movie"
            ? "movie"
            : "next_watch";

      state.items[idx] = {
        ...existing,
        ...updates,
        title: nextTitle,
        type: nextType,
        badge: nextBadge,
        category: nextCategory,
        imageUrl:
          updates.imageUrl !== undefined && updates.imageUrl.trim()
            ? updates.imageUrl.trim()
            : existing.imageUrl,
      };
      localStorage.setItem(CATALOG_KEY, JSON.stringify(state.items));
    },
    deleteItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => String(item.id) !== String(id));
      state.reminders = state.reminders.filter((r) => String(r) !== String(id));
      state.myList = state.myList.filter((m) => String(m) !== String(id));
      localStorage.setItem(CATALOG_KEY, JSON.stringify(state.items));
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(state.reminders));
      localStorage.setItem(MY_LIST_KEY, JSON.stringify(state.myList));
    },
    toggleReminder: (state, action) => {
      const id = action.payload;
      if (state.reminders.includes(id)) {
        state.reminders = state.reminders.filter((item) => item !== id);
      } else {
        state.reminders.push(id);
      }
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(state.reminders));
    },
    toggleMyList: (state, action) => {
      const id = action.payload;
      if (state.myList.includes(id)) {
        state.myList = state.myList.filter((item) => item !== id);
      } else {
        state.myList.push(id);
      }
      localStorage.setItem(MY_LIST_KEY, JSON.stringify(state.myList));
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
