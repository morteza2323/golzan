// app/store.js
import { configureStore } from "@reduxjs/toolkit";
import { projectsApi } from "./services/projectsApi";
import { authApi } from "./services/authApi";

export const store = configureStore({
  reducer: {
    [projectsApi.reducerPath]: projectsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(projectsApi.middleware , authApi.middleware),
});
