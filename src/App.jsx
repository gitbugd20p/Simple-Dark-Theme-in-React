import { useEffect, useState } from "react";
import BannerImg from "../public/nature-image.jpg";
import "./App.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  // Toggle theme handler
  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Apply theme class on mount and whenever theme changes
  useEffect(() => {
    // for tailwindcss dark:class
    const root = document.documentElement;
    isDarkMode ? root.classList.add("dark") : root.classList.remove("dark");

    // for manual theme-dark classes
    document.body.classList.remove("theme-dark", "theme-light");
    document.body.classList.add(isDarkMode ? "theme-dark" : "theme-light");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">Simple Dark Theme</div>
        <div className="nav-right">
          <a
            href="#"
            className="rounded px-3 py-2 text-black hover:bg-gray-200 dark:bg-red-700 dark:text-white dark:hover:bg-gray-200 dark:hover:!text-black"
          >
            Home
          </a>

          <a
            href="#"
            className="rounded px-3 py-2 text-black hover:bg-gray-200 dark:bg-red-700 dark:text-white dark:hover:bg-gray-200 dark:hover:!text-black"
          >
            About
          </a>
          <a
            href="#"
            className="rounded px-3 py-2 text-black hover:bg-gray-200 dark:bg-red-700 dark:text-white dark:hover:bg-gray-200 dark:hover:!text-black"
          >
            Service
          </a>
          <button className="theme-toggle-btn" onClick={handleToggleTheme}>
            <span className="theme-icon">{isDarkMode ? "☀️" : "🌙"}</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1>Welcome to My Simple Dark Theme Page</h1>
          <p>
            This is a short description of the page. It’s fully responsive and
            supports light/dark themes. You can easily customize it or connect
            it with your React theme toggle functionality.
          </p>
          <button className="see-more-btn">See More</button>
        </div>
        <div className="hero-right">
          <img src={BannerImg} alt="Hero" />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Simple Dark Theme. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
