import { useState } from 'react';
import Layout from './components/Layout.jsx';

export default function App() {
  const [user] = useState({ name: '김코딧', email: 'codeit@example.com' });
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app ${theme}`}>
      <Layout user={user} theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}
