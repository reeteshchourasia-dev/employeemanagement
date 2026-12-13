import { createSlice } from '@reduxjs/toolkit';
import { fetchEmployee, addEmployee } from './employeeThunks';

const initialState = {
  value: 0,
  items:[],
  status: 'idel',
  error: null,
  adding: false,
  addError: null,
  lastAdded: null,
  lastFetchedAt: null,
};

const isAbort =(action) =>
     action.error?.name==='AbortError' || action.meta?.aborted;
const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    ClearAddState(state){
        state.addError = null;
        state.lastAdded= null;
    },
  },
extraReducers: (builder)=>{
    builder.addCase(fetchEmployee.pending, (state)=> {
        state.status='loading';
        state.error= null;
    })
    .addCase(fetchEmployee.fulfilled, (state, action) =>{
        state.status='Succeeded';
        state.items= action.payload;
        state.lastFetchedAt=Date.now();
    })
    .addCase(fetchEmployee.rejected, (state, action) => {
        if(isAbort(action)) {
            state.status= state.items.length ? 'succeeded' : 'idel';
            return;
        }
        state.status ='failed';
        state.error= action.error.message|| 'failed to fetch employee';
    })
    .addCase(addEmployee.pending, (state) => {
        state.adding=true;
        state.addError= null;
        state.lastAdded=null;
    })
    .addCase(addEmployee.fulfilled, (state, action) => {
        state.adding= false;
        const existingIds =new Set(state.items.users.map((u) => u.id));
        const user ={ ...action.payload, _local:true};
        if(existingIds.has(user.id)) user.id= Math.max(...existingIds)+1;
        state.items.users.unshift(user);
        state.lastAdded=user;
    })
    .addCase(addEmployee.rejected, (state, action) => {
        state.adding=false;
        if(!isAbort(action)) state.addError= action.error.message|| 'Failed to add employee';
    })
}

});

export const { increment, decrement, incrementByAmount } = employeeSlice.actions;
export default employeeSlice.reducer;