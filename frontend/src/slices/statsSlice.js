import { createSlice } from "@reduxjs/toolkit"
import { toast } from "react-hot-toast"

const initialState = {
  dailyStats: localStorage.getItem("dailyStats")
    ? JSON.parse(localStorage.getItem("dailyStats"))
    : null,
  weeklyStats: localStorage.getItem("weeklyStats")
    ? JSON.parse(localStorage.getItem("weeklyStats"))
    : null,
  monthlyStats: localStorage.getItem("monthlyStats")
    ? JSON.parse(localStorage.getItem("monthlyStats"))
    : null,
}

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {
    calculateDailyStats: (state, action) => {
      const { tasks } = action.payload
      const completed = tasks.filter((t) => t.completed).length
      const total = tasks.length
      const productivity = total > 0 ? Math.round((completed / total) * 100) : 0

      state.dailyStats = { completed, total, productivity }
      localStorage.setItem("dailyStats", JSON.stringify(state.dailyStats))
      toast.success("Daily stats updated")
    },

    calculateWeeklyStats: (state, action) => {
      const { tasksByDay } = action.payload
      let total = 0
      let completed = 0

      Object.values(tasksByDay).forEach((tasks) => {
        total += tasks.length
        completed += tasks.filter((t) => t.completed).length
      })

      const productivity = total > 0 ? Math.round((completed / total) * 100) : 0

      state.weeklyStats = { completed, total, productivity }
      localStorage.setItem("weeklyStats", JSON.stringify(state.weeklyStats))
      toast.success("Weekly stats updated")
    },

    calculateMonthlyStats: (state, action) => {
      const { tasksByDay } = action.payload
      let total = 0
      let completed = 0

      Object.values(tasksByDay).forEach((tasks) => {
        total += tasks.length
        completed += tasks.filter((t) => t.completed).length
      })

      const productivity = total > 0 ? Math.round((completed / total) * 100) : 0

      state.monthlyStats = { completed, total, productivity }
      localStorage.setItem("monthlyStats", JSON.stringify(state.monthlyStats))
      toast.success("Monthly stats updated")
    },

    resetStats: (state) => {
      state.dailyStats = null
      state.weeklyStats = null
      state.monthlyStats = null
      localStorage.removeItem("dailyStats")
      localStorage.removeItem("weeklyStats")
      localStorage.removeItem("monthlyStats")
      toast.success("Stats reset")
    },
  },
})

export const {
  calculateDailyStats,
  calculateWeeklyStats,
  calculateMonthlyStats,
  resetStats,
} = statsSlice.actions

export default statsSlice.reducer
