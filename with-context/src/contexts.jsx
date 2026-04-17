import { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);
const ThemeContext = createContext(null);

export function AppProvider({ children }) {
  const [user] = useState({ name: '김코딧', email: 'codeit@example.com' });
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
export const useTheme = () => useContext(ThemeContext);
