import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentUser, setCurrentUser] = useState({
    username: 'h4ck3r_01',
    team: 'Binary Bandits',
    score: 1850,
    rank: 14,
    solved: 15
  });

  // Values to be provided to the app
  const value = {
    currentPage,
    setCurrentPage,
    currentUser,
    setCurrentUser
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
