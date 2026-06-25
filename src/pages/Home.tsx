import { useState} from "react";
import { themeContext } from "./context";
import AboutMe from "../components/Card";
import ProfileCard from "../components/Info";
import Header from "../components/Header";
// import Carousel from "../components/Carousel";

import "../styles/Home.css"

export function Home() {
  const [theme, setTheme] = useState("dark");

  const themButton = () => {
    setTheme((crr) => (crr === "light" ? "dark" : "light"));
  };

  return (
    <themeContext.Provider value={{ theme, themButton }}>
      <div className="app" id={theme}>
            <Header themButton={themButton}/>
        <div id="Home">
            <ProfileCard/>
            <AboutMe/>
        </div>
      </div>
    </themeContext.Provider>
  );
}
