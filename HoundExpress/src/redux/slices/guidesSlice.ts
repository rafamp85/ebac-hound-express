import {PENDING} from "../../interfaces/Status.ts";
import {createSlice} from "@reduxjs/toolkit";


const initialState: { guides: any[]; guideNumber: number; origin: string; destination: string; recipient: string; date: string; status: string } = {
  guides: [],
  guideNumber: 0,
  origin: '',
  destination: '',
  recipient: '',
  date: '',
  status: PENDING,
}

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {
    addGuide: (state, action) => {
      state.guides = [...state.guides, action.payload];
      state.guideNumber = state.guides.length;
    },
    updateGuideNumber: (state, action) => {
      state.guideNumber = action.payload;
    },
    updateOrigin: (state, action) => {
      state.origin = action.payload;
    },
    updateDestination: (state, action) => {
      state.destination = action.payload;
    },
    updateRecipient: (state, action) => {
      state.recipient = action.payload;
    },
    updateDate: (state, action) => {
      state.date = action.payload;
    },
    updateGuideStatus: (state, action) => {
      state.status = action.payload;
    }
  }
});

export const {addGuide, updateGuideNumber, updateOrigin, updateDestination, updateRecipient, updateDate, updateGuideStatus} = guidesSlice.actions;
export default guidesSlice.reducer;