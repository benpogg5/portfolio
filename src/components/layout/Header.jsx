import ThemeButton from "../ui/ThemeButton";
import Navbar from "./Navbar";

import { useState } from "react";

import "../../styles/Header.css";
import { CrossIcon, MenuIcon } from "../Icons";

const Header = () => {
  const [ isMenu, setIsMenu ] = useState(true);
  
  const toggleMenu = () => {
    setIsMenu(!isMenu);
  }

  return (
    <header className="header">
      {
        isMenu && <><Navbar /><ThemeButton /></>
      }
      <button className="button hide-button" onClick={toggleMenu}>
        {isMenu && <CrossIcon /> || <MenuIcon />}
      </button>
    </header>
  );
};

export default Header;
