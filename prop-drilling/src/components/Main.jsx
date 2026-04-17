import Page from './Page.jsx';

export default function Main({ user, theme, toggleTheme }) {
  return (
    <main className="main">
      <Page user={user} theme={theme} toggleTheme={toggleTheme} />
    </main>
  );
}
