import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
import { useEffect } from "react";

export const createTask = createAsyncThunk('tasks/createTask', async(task,{rejectWithValue}) => {
    try {
        const res = await axiosInstance.post('/task',task);
        console.log(res);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.message);
    }
})

export const getAllTask = createAsyncThunk('tasks/getAllTask', async(_,{rejectWithValue}) => {
    try {
        const res = await axiosInstance.get('/task');
        return res.data;        
    } catch (error) {
        return rejectWithValue(error.response.message)
    }
});

const taskSlice = createSlice({
    name : "tasks",
    initialState : {
        taskData : [],
        isLogin : false,
        loading : false,
        error : false
    },
    reducers : {

    },
    extraReducers : (builder) => {
        builder.addCase(createTask.pending,(state) => {
            state.loading = true;
        })
        builder.addCase(createTask.fulfilled,(state,action) => {
            state.taskData.push(action.payload);
            state.loading = false;
        })
        builder.addCase(getAllTask.fulfilled,(state,action) => {
            state.taskData = action.payload;
        })
    }
})

export default taskSlice.reducer;