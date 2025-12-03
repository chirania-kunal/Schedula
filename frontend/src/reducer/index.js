import { combineReducers } from "@reduxjs/toolkit";
import authReducer from '../slices/authSlice'
import taskReucer from '../slices/taskSlice'
import statsReducer from '../slices/statsSlice'
import analyticsReducer from '../slices/analyticsSlice'
import scheduleReducer from '../slices/scheduleSlice'
import profileReducer from '../slices/profileSlice'


const rootReducer = combineReducers({
    auth: authReducer,
    tasks:taskReucer,
    stats : statsReducer,
    analytics:analyticsReducer,
    schedule:scheduleReducer,
    profile:profileReducer,
})

export default rootReducer