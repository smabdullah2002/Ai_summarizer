import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

// Replace this with your real authentication logic
const isAuthenticated = () => {
  return Boolean(localStorage.getItem('token'));
};

const PrivateRoute = ({ children }) => {
  const location = useLocation();
  if (!isAuthenticated()) {
    // Redirect to home or login, and preserve the current location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

export default PrivateRoute;
