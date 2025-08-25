import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slices/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

// ✅ Type for entire Redux state
export type RootState = ReturnType<typeof store.getState>;

// ✅ Type for dispatch
export type AppDispatch = typeof store.dispatch;

export default store;
