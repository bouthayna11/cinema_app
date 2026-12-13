import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import catalogReducer from "./catalogSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    catalog: catalogReducer,
  },
});
