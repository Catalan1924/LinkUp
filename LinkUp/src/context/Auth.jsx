// src/context/Auth.jsx (temporary test)
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const value = {
    currentUser: user,
    userProfile: user,
    loading: false,
    login: () => console.log('login'),
    logout: () => console.log('logout'),
    signup: () => console.log('signup')
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};