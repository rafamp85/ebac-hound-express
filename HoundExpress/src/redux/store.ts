import {configureStore} from "@reduxjs/toolkit";
import guidesReducer from "./slices/guidesSlice.ts";

export const store = configureStore({
  reducer: {
    guides: guidesReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;

export default store;