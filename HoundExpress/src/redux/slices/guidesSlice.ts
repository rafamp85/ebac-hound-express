import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export interface Guide {
  guideNumber: string | number;
  origin: string;
  destination: string;
  recipient: string;
  date: string;
  status: string;
}

const initialState: { guides: Guide[]; guideNumber: number; origin: string; destination: string; recipient: string; date: string } = {
  guides: [],
  guideNumber: 0,
  origin: '',
  destination: '',
  recipient: '',
  date: '',
}

const guidesSlice = createSlice({
  name: "guides",
  initialState,
  reducers: {
    addGuide: (state, action: PayloadAction<Guide>) => {
      state.guides.push(action.payload);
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
    updateGuideStatus: (state, action: PayloadAction<{ guideNumber: string | number; status: string }>) => {
      const guide = state.guides.find(
        (guide) => String(guide.guideNumber) === String(action.payload.guideNumber)
      );

      if (guide) {
        guide.status = action.payload.status;
      }
    }
  }
});

export const {addGuide, updateGuideNumber, updateOrigin, updateDestination, updateRecipient, updateDate, updateGuideStatus} = guidesSlice.actions;
export default guidesSlice.reducer;