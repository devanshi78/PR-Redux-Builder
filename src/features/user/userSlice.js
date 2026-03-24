import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const createUser = createAsyncThunk('users/createUser', async (user, { rejectWithValue }) => {
    try {
        user.role = 'employee'
        const res = await axiosInstance.post('/user', user);
        console.log(res.data)
        return res.data;
    } catch (error) {
        console.log(error.message);
        return rejectWithValue(error.message)
    }
})

export const getAllUser = createAsyncThunk('users/getAllUser', async (_, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get('/user');
        return res.data;
    } catch (error) {
        console.log(error.message);
        return rejectWithValue(error.message)
    }
})

const userSlice = createSlice({
    name: "users",
    initialState: {
        users: [],
        user : {},
        isLogin: false,
        loading: false,
        error: false
    },
    reducers: {
        userLogin(state,action){
            state.isLogin = true;
            state.user = action.payload;
        },
        userLogout(state){
            state.isLogin = false;
            state.user = {};
        }
    },
    extraReducers: (builder) => {
        builder.addCase(createUser.fulfilled, (state, action) => {
            state.users.push(action.payload);
        })
        builder.addCase(getAllUser.fulfilled, (state, action) => {
            state.users = action.payload.filter(val => val.role != 'admin');
        })
    }
})

export const {userLogin, userLogout} = userSlice.actions;
export default userSlice.reducer;