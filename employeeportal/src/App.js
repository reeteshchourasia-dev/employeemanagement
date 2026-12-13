
import { Provider } from 'react-redux';
import Dashboard from './pages/Dashboard';
import { store } from './app/store';

function App() {
  return (
    <Provider store={store}>
   
    <div className="App">
      <Dashboard/>
    </div>
     </Provider>
  );
}

export default App;
