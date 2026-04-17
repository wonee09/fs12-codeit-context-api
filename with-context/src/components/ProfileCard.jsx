import { useUser, useTheme } from '../contexts.jsx';

export default function ProfileCard() {
  const user = useUser();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`card ${theme}`}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>현재 테마: {theme}</p>
      <button onClick={toggleTheme}>테마 전환</button>
    </div>
  );
}
