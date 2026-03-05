import React, { useEffect, useState } from "react";
import { TiWeatherSunny } from "react-icons/ti";
import { BsMoonStars } from "react-icons/bs";

type Theme = "light" | "dark";

function DarkLightButton() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    return savedTheme ? savedTheme : "light";
  });

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark")
    document.documentElement.classList.add(theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button className="cursor-pointer transition-transform duration-300 hover:scale-130" onClick={toggleTheme}>
      {theme === "light" ? <BsMoonStars className="w-[23px] h-[23px]"/> : <TiWeatherSunny className="w-[35px] h-[35px]" />}
    </button>
  );
}

export default DarkLightButton;