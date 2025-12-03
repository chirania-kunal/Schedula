import { createSlice } from "@reduxjs/toolkit";
import {toast} from 'react-hot-toast'

const initialState={
    tasks:localStorage.getItem("tasks") 
    ? JSON.parse(localStorage.getItem("tasks"))
    : [],
    totalTasks: localStorage.getItem("totalTasks")
    ? JSON.parse(localStorage.getItem("totalTasks"))
    : 0,
    totalHours: localStorage.getItem("totalHours") 
    ? JSON.parse(localStorage.getItem("totalHours"))
    : 0,
};

const taskSlice= createSlice({
    name:"tasks",
    initialState,
    reducers:{

        setTasks(state, action) {
         state.tasks = action.payload;
        },
        setTaskStats: (state, action) => {
            state.totalTasks = action.payload.totalTasks;
            state.totalHours = action.payload.totalHours;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },  
        resetTasks: (state) => {
            // reset for selected date only
            state.tasks = [];
            state.totalTasks = 0;
            state.totalHours = 0;
        },
    }

});


export const { setTasks,setTaskStats,setLoading,resetTasks } = taskSlice.actions
export default taskSlice.reducer