import Header from './Header.jsx';
import Main from './Main.jsx';

export default function Layout({ user, theme, toggleTheme }) {
  return (
    <>
      <Header user={user} theme={theme} />
      <Main user={user} theme={theme} toggleTheme={toggleTheme} />
    </>
  );
}
