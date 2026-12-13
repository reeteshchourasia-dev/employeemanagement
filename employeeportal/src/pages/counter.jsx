import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { increment, decrement } from '../features/counterSlice';

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Count: {count}</h2>
      <button onClick={() => dispatch(increment())} className="mr-2">+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};

export default Counter;