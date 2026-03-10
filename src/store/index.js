// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import contactReducer from './slices/contactSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    contact: contactReducer,
  },
});

export default store;
