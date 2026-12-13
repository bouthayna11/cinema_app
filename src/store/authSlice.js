import { createSlice } from "@reduxjs/toolkit";

const USERS_KEY = "cinema_app_users";
const CURRENT_USER_KEY = "cinema_app_current_user";

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const initialState = {
  users: loadFromStorage(USERS_KEY, []),
  currentUser: loadFromStorage(CURRENT_USER_KEY, null),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register: (state, action) => {
      const newUser = {
        id: Date.now(),
        ...action.payload,
      };
      state.users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(state.users));
    },
    login: (state, action) => {
      state.currentUser = action.payload;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem(CURRENT_USER_KEY);
    },
    updateProfile: (state, action) => {
      if (!state.currentUser) return;
      const previousEmail = state.currentUser.email;
      const updatedUser = {
        ...state.currentUser,
        ...action.payload,
      };
      state.currentUser = updatedUser;
      const idx = state.users.findIndex(
        (u) =>
          (updatedUser.id && u.id === updatedUser.id) ||
          (previousEmail && u.email.toLowerCase() === previousEmail.toLowerCase())
      );
      if (idx !== -1) {
        state.users[idx] = { ...state.users[idx], ...updatedUser };
        localStorage.setItem(USERS_KEY, JSON.stringify(state.users));
      }
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
    },
    resetPassword: (state, action) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (user) {
        user.password = password;
        localStorage.setItem(USERS_KEY, JSON.stringify(state.users));
      }
    },
  },
});

export const { register, login, logout, updateProfile, resetPassword } =
  authSlice.actions;
export default authSlice.reducer;
