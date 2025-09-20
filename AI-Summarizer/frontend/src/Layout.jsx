import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
// If you import App here, change to Summarizer if used

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;