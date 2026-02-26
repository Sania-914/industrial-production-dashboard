import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
<div className="flex h-screen">
  <Sidebar />

  <div className="flex flex-col flex-1">
    <Navbar />

    <div className="flex-1 overflow-auto">
      <Dashboard />
    </div>
  </div>
</div>
  );
};

export default App;