import { createAsyncThunk } from "@reduxjs/toolkit";
export const fetchEmployee=createAsyncThunk('employee/fetchEmployee',async ()=>{
    const response =await fetch('https://dummyjson.com/users');
    if(!response.ok)
    {
        throw new Error('failed to fetch employees');
    }
    return response.json();
});

export const addEmployee = createAsyncThunk('employee/addEmployee', async (employeeData, { rejectWithValue }) => {
  try {
    const response = await fetch('https://dummyjson.com/users/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employeeData),
    });

    if (!response.ok) {
      throw new Error('Failed to add employee');
    }

    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});