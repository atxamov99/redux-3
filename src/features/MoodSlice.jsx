import React from "react";
import { createSlice } from "@reduxjs/toolkit";

const moodSlice = createSlice({
  name: "mood",
  initialState: {
    mood: "",
    week: []   // <— yangi maydon
  },
  reducers: {
    setMood(state, action) {
      state.mood = action.payload;

      // Har safar yangi kayfiyat qo‘shilganda weekga ham yozamiz
      state.week.push({
        mood: action.payload,
        date: new Date().toISOString().split("T")[0] // YYYY-MM-DD
      });

      // faqat oxirgi 7 ta yozuv qoldirish (ixtiyoriy, lekin chiroyli)
      if (state.week.length > 7) {
        state.week = state.week.slice(-7);
      }
    },

    clearWeek(state) {
      state.week = [];
    }
  }
});

export const { setMood, clearWeek } = moodSlice.actions;
export default moodSlice.reducer;