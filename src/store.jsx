import { configureStore } from '@reduxjs/toolkit'
import moodReducer from './features/MoodSlice'
import React from 'react';

export const store = configureStore({
  reducer: {
    mood: moodReducer
  }
});