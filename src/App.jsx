import "./App.css";
import { useTheme } from "./context/ThemeContext";

import Header from "./components/layout/Header";
import HomePage from "./pages/home/HomePage";

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <Header />
      <HomePage />
    </div>
  );
}

export default App;
