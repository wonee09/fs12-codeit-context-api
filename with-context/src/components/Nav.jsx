import { useUser, useTheme } from '../contexts.jsx';

export default function Nav() {
  const user = useUser();
  const { theme } = useTheme();
  return (
    <nav className="nav">
      {user.name} 님 · 테마: {theme}
    </nav>
  );
}
