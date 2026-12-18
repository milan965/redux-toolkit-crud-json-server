import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const API_URL = "http://localhost:8000/users";


//view User
export const allUsers = createAsyncThunk("users/fetchUsers",async () => {
    const res = await axios.get(API_URL)
    return res.data;
})

//add user
export const addUser = createAsyncThunk("users/adduser",async(user) => {
    const res = await axios.post(API_URL,user)
    return res.data
})

//delete user
export const deleteUser = createAsyncThunk("users/deleteuser",async(id)=>{
    const res = await axios.delete(`${API_URL}/${id}`)
    return id
})

//update user
export const updateUser = createAsyncThunk("users/updateuser",async(user)=>{
   
    const res = await axios.put(`${API_URL}/${user.id}`,user)
    return res.data
    
})

 const userSlice = createSlice({
    name:'users',

    initialState : {
        users : [],
        loading : false,
        error : null
    },

   
    extraReducers : (builder) => {
        builder



        //view users

        .addCase(allUsers.pending,(state)=>{
            state.loading=true
        })

        .addCase(allUsers.fulfilled,(state,action)=>{
            state.loading = false,
            state.users = action.payload
        })
        
        .addCase(allUsers.rejected,(state,action)=>{
            state.loading = false,
            state.error = action.error.message
        })

        //add user

        .addCase(addUser.fulfilled,(state,action)=>{
             state.loading = false,
             state.users.push(action.payload)
        })

        .addCase(deleteUser.fulfilled,(state,action)=>{
                state.loading = false,
                state.users = state.users.filter(user => user.id != action.payload)
        })

        .addCase(updateUser.fulfilled,(state,action)=>{
            state.loading = false
           
            const index = state.users.findIndex((val)=>{
                return val.id === action.payload.id
            })

            if(index != -1){
                state.users[index] = action.payload
            }
            
        })


    }
})

export default userSlice.reducer;