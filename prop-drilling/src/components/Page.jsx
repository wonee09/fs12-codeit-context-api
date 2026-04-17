import ProfileCard from './ProfileCard.jsx';

export default function Page({ user, theme, toggleTheme }) {
  return (
    <section>
      <ProfileCard user={user} theme={theme} toggleTheme={toggleTheme} />
    </section>
  );
}
