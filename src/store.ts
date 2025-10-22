
// ...existing code...
import { configureStore } from "@reduxjs/toolkit";
import { charactersApi } from "./features/characters/charactersApi"; // <- CORRECCIÓN: import correcto
import { postsApi } from "./features/posts/postsApi";

export const store = configureStore({
  reducer: {
    [charactersApi.reducerPath]: charactersApi.reducer,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(charactersApi.middleware)
      .concat(postsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// ...existing code...