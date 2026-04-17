import Nav from './Nav.jsx';

export default function Header({ user, theme }) {
  return (
    <header className="header">
      <strong>Codeit 수업</strong>
      <Nav user={user} theme={theme} />
    </header>
  );
}
