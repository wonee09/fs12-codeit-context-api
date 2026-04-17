import { AppProvider, useTheme } from "./contexts.jsx";
import Layout from "./components/Layout.jsx";

export default function App() {
  const { theme } = useTheme();

  return (
    <AppProvider>
      <div className={`app ${theme}`}>
        <Layout />
      </div>
    </AppProvider>
  );
}
