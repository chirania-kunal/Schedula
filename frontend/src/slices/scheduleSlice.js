import { createSlice } from "@reduxjs/toolkit"
import { toast } from "react-hot-toast"

const initialState = {
  events: {}, // { "2025-08-27": [ { id, title, start, end, completed } ] }
  syncStatus: "idle", // idle | syncing | success | failed
}

const scheduleSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    addEvent: (state, action) => {
      const { date, event } = action.payload
      if (!state.events[date]) {
        state.events[date] = []
      }
      state.events[date].push({
        id: Date.now(),
        ...event,
        completed: false,
      })
      toast.success("Event added successfully")
    },

    updateEvent: (state, action) => {
      const { date, eventId, updatedEvent } = action.payload
      if (state.events[date]) {
        const index = state.events[date].findIndex((e) => e.id === eventId)
        if (index !== -1) {
          state.events[date][index] = {
            ...state.events[date][index],
            ...updatedEvent,
          }
          toast.success("Event updated")
        }
      }
    },

    deleteEvent: (state, action) => {
      const { date, eventId } = action.payload
      if (state.events[date]) {
        state.events[date] = state.events[date].filter((e) => e.id !== eventId)
        toast.success("Event deleted")
      }
    },

    markEventComplete: (state, action) => {
      const { date, eventId } = action.payload
      if (state.events[date]) {
        const event = state.events[date].find((e) => e.id === eventId)
        if (event) {
          event.completed = true
          toast.success("Event marked as complete")
        }
      }
    },

    syncWithGoogleCalendar: (state, action) => {
      // This would normally trigger a saga/thunk for async work
      state.syncStatus = "syncing"
    },

    syncSuccess: (state) => {
      state.syncStatus = "success"
      toast.success("Synced with Google Calendar")
    },

    syncFailed: (state) => {
      state.syncStatus = "failed"
      toast.error("Failed to sync with Google Calendar")
    },

    resetCalendar: (state) => {
      state.events = {}
      state.syncStatus = "idle"
    },
  },
})

export const {
  addEvent,
  updateEvent,
  deleteEvent,
  markEventComplete,
  syncWithGoogleCalendar,
  syncSuccess,
  syncFailed,
  resetCalendar,
} = scheduleSlice.actions

export default scheduleSlice.reducer
