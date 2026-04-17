export default function ProfileCard({ user, theme, toggleTheme }) {
  return (
    <div className={`card ${theme}`}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>현재 테마: {theme}</p>
      <button onClick={toggleTheme}>테마 전환</button>
    </div>
  );
}
