// src/context/ThemeContext.jsx
import { createContext, useState, useContext } from 'react';

// 1. Create the context
const ThemeContext = createContext();

// 2. ThemeProvider component
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle function
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    // ✅ Add a parent div with 'dark' class for Tailwind
    <div className={isDarkMode ? 'dark' : ''}>
      <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </div>
  );
};

// 3. Custom hook to use ThemeContext
export const useTheme = () => {
  return useContext(ThemeContext);
};