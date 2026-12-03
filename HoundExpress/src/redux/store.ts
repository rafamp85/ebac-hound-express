import {configureStore} from "@reduxjs/toolkit";
import guidesReducer from "./slices/guidesSlice.ts";

export const store = configureStore({
  reducer: {
    guides: guidesReducer,
  }
});

export default store;