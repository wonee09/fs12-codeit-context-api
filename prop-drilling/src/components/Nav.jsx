export default function Nav({ user, theme }) {
  return (
    <nav className="nav">
      {user.name} 님 · 테마: {theme}
    </nav>
  );
}
