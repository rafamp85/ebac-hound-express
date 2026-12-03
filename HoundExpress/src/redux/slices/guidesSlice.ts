import {PENDING} from "../../interfaces/Status.ts";
import {createSlice} from "@reduxjs/toolkit";


const initialState: { guides: number; status: string } = {
  guides: 0,
  status: PENDING,
}

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {
    addGuide: (state, action) => {
      state.guides = action.payload;
    },
    updateGuideStatus: (state, action) => {
      state.status = action.payload;
    }
  }
});

export const {addGuide, updateGuideStatus} = guidesSlice.actions;
export default guidesSlice.reducer;