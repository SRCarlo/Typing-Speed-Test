import React, { useState, useEffect } from "react";
import TypingTest from "./components/TypingTest";
import Leaderboard from "./components/Leaderboard";
import Footer from "./components/Footer";
import { FiSun, FiMoon } from "react-icons/fi";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("darkMode");
      if (stored !== null) return stored === "true";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  return (
    <div
      className={`
        min-h-screen flex flex-col
        transition-colors duration-700 ease-in-out
        bg-gradient-to-r
        ${
          darkMode
            ? "from-[#0D1B2A] via-[#1B263B] to-[#415A77]" // Dark gradient
            : "from-blue-400 via-blue-200 to-white"      // Light gradient
        }
        text-gray-900 dark:text-gray-100
      `}
    >
      <header className="max-w-4xl w-full mx-auto px-6 py-4 flex justify-between items-center select-none">
        <h1 className="text-3xl font-semibold tracking-tight">Typing Speed Test</h1>

        <button
          aria-label="Toggle Dark Mode"
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? (
            <FiSun size={24} className="text-yellow-400" />
          ) : (
            <FiMoon size={24} className="text-blue-500" />
          )}
        </button>
      </header>

      <main className="flex-grow max-w-4xl w-full mx-auto px-6 pb-12">
        <TypingTest setLeaderboard={setLeaderboard} />
        <Leaderboard leaderboard={leaderboard} />
      </main>

      <Footer />
    </div>
  );
}
