import React from 'react';

import './App.css';
import UserGrid from './components/UserGrid';


function App() {
  return (
    <div className="App">
      <h2 style={{ textAlign: 'center', margin: '20px 0' }}>User Data Grid</h2>
      <UserGrid />
    </div>
  );
}

export default App;
