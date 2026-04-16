import React from 'react';
import Dashboard from './components/Dashboard';
import Purchases from './components/Purchases';
import Transfers from './components/Transfers';
import Assignments from './components/Assignments';

function App() {
  return (
    <div>
      <Dashboard />
      <Purchases />
      <Transfers />
      <Assignments />
    </div>
  );
}

export default App;