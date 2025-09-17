import { configureStore } from '@reduxjs/toolkit'
import productsReducer from "../Components/ProductSlice";
import commentReducer from "../Components/CommentSlice"

export const store = configureStore({
  reducer: {
    products: productsReducer,
    Comments: commentReducer
  },
})