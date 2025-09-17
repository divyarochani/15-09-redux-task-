import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchComments = createAsyncThunk(
    async () => {
    const res = await axios.get("https://dummyjson.com/comments"); 
    return res.data;
  }
);
const CommentSclice = createSlice({
    name:"Comments",
    initialState:{
        items : [],
        loadings : false,
        errors : null

    }
    , 
    extraReducers : (builder) => {
        builder
        .addCase(fetchComments.pending , (state)=> {
            state.loadings = true ;
            
        })
        .addCase(fetchComments.fulfilled , (state,action) => {
            state.loadings = false;
            state.items = action.payload
        })
        .addCase(fetchComments.rejected , (state,action)=>{
            state.loadings = false ;
            state.errors = action.error.message
        })
    }
})
export default CommentSclice.reducer