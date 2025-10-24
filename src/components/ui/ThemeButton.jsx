import { useTheme } from "../../context/ThemeContext";
import { MoonIcon, SunIcon } from "../Icons";

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="button theme-button" onClick={toggleTheme}>
      {
        theme === "dark"
        ? <MoonIcon />
        : <SunIcon />
      }
    </button>
  );
};

export default ThemeButton;
