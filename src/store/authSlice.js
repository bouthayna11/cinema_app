import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  currentUser: null,
  isAuthenticated: false,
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
    },

    login: (state, action) => {
      state.currentUser = action.payload;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },

    updateProfile: (state, action) => {
      if (!state.currentUser) return;

      state.currentUser = {
        ...state.currentUser,
        ...action.payload,
      };

      const index = state.users.findIndex(
        (user) => user.id === state.currentUser.id
      );

      if (index !== -1) {
        state.users[index] = state.currentUser;
      }
    },

    resetPassword: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        (user) => user.email === email
      );

      if (user) {
        user.password = password;
      }
    },
  },
});

export const {
  register,
  login,
  logout,
  updateProfile,
  resetPassword,
} = authSlice.actions;

export default authSlice.reducer;