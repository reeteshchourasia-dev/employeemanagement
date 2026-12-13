import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counterSlice'; 
import employeeReducer from '../features/employeeSlice';
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    employee: employeeReducer,
  },
});

store.subscribe(() => {
  console.log('Updated State:', store.getState());
});