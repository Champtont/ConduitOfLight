// src/store/slices/contactSlice.js
import { createSlice } from '@reduxjs/toolkit';

const contactSlice = createSlice({
  name: 'contact',
  initialState: {
    form: { name: '', email: '', vision: '' },
    submitted: false,
    submitting: false,
  },
  reducers: {
    updateField(state, action) {
      const { field, value } = action.payload;
      state.form[field] = value;
    },
    submitStart(state) {
      state.submitting = true;
    },
    submitSuccess(state) {
      state.submitting = false;
      state.submitted = true;
      state.form = { name: '', email: '', vision: '' };
    },
    resetForm(state) {
      state.submitted = false;
      state.form = { name: '', email: '', vision: '' };
    },
  },
});

export const { updateField, submitStart, submitSuccess, resetForm } = contactSlice.actions;
export default contactSlice.reducer;
