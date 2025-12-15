import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <div className="App">
        <header className="app-header">
          <h1>ToDo List</h1>
        </header>
        <main>
          <AddTask />
          <ListTask />
        </main>
      </div>
    </Provider>
  );
};

export default App;
