import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  totalTasks: 0,
  completedTasks: 0,
  streak: 0, // continuous days of completion
  dailySummary: {} // e.g. { "2025-08-27": {completed: 3, total: 5} }
}

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    updateDailySummary: (state, action) => {
      const { date, completed, total } = action.payload
      state.dailySummary[date] = { completed, total }

      // update overall totals
      state.totalTasks += total
      state.completedTasks += completed
    },

    incrementStreak: (state) => {
      state.streak += 1
    },

    resetStreak: (state) => {
      state.streak = 0
    },

    resetAnalytics: (state) => {
      state.totalTasks = 0
      state.completedTasks = 0
      state.streak = 0
      state.dailySummary = {}
    },
  },
})

export const {
  updateDailySummary,
  incrementStreak,
  resetStreak,
  resetAnalytics,
} = analyticsSlice.actions

export default analyticsSlice.reducer
