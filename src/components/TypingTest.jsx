import React, { useState, useEffect, useRef } from "react";
import { FiRefreshCcw, FiClock, FiZap, FiCheckCircle } from "react-icons/fi";

const SENTENCE_API = "https://hipsum.co/api/?type=hipster-centric&sentences=3";

function calculateWPM(charCount, timeInSeconds) {
  return timeInSeconds > 0 ? Math.round((charCount / 5 / timeInSeconds) * 60) : 0;
}

export default function TypingTest({ setLeaderboard }) {
  const [sentence, setSentence] = useState("");
  const [loading, setLoading] = useState(true);
  const [userInput, setUserInput] = useState("");
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef(null);

  async function fetchSentence() {
    setLoading(true);
    try {
      const res = await fetch(SENTENCE_API);
      const data = await res.json();
      setSentence(data.join(" "));
      setUserInput("");
      setTime(0);
      setStarted(false);
      setFinished(false);
    } catch {
      setSentence("Practice makes perfect. Keep typing and improve your speed!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSentence();
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (started && !finished) {
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [started, finished]);

  const calculateAccuracy = () => {
    let correctChars = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === sentence[i]) correctChars++;
    }
    return userInput.length > 0 ? (correctChars / userInput.length) * 100 : 0;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    if (!started) setStarted(true);
    if (value.length > sentence.length) return;
    setUserInput(value);

    if (value === sentence) {
      setFinished(true);
      clearInterval(timerRef.current);

      const wpm = calculateWPM(value.length, time + 1);
      const accuracy = calculateAccuracy();

      alert(`Well done! Your stats:\nWPM: ${wpm}\nAccuracy: ${accuracy.toFixed(1)}%`);

      if (setLeaderboard) {
        setLeaderboard((prev) => {
          const newEntry = {
            name: "Guest",
            wpm,
            accuracy,
            timestamp: Date.now(),
          };
          const updated = [newEntry, ...prev].slice(0, 5);
          return updated;
        });
      }
    }
  };

  const renderSentence = () => {
    return sentence.split("").map((char, i) => {
      let colorClass = "text-gray-700 dark:text-gray-300";
      if (i < userInput.length) {
        colorClass = char === userInput[i] ? "text-green-600" : "text-red-600";
      }
      return (
        <span key={i} className={`transition-colors duration-200 select-none ${colorClass}`}>
          {char}
        </span>
      );
    });
  };

  return (
    <section className="max-w-3xl mx-auto mt-10">
      <div
        className="mb-6 p-6 rounded-md shadow-md bg-white dark:bg-gray-800
          font-mono text-lg min-h-[120px] select-none text-gray-700 dark:text-gray-300"
      >
        {loading ? (
          <div className="animate-pulse text-gray-400 dark:text-gray-500">Loading sentence...</div>
        ) : (
          <p className="break-words">{renderSentence()}</p>
        )}
      </div>

      <textarea
        className="w-full p-4 rounded-md border border-gray-300 dark:border-gray-600
          bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-mono text-lg
          resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400
          transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        rows={4}
        disabled={loading || finished}
        value={userInput}
        onChange={handleChange}
        placeholder="Start typing here..."
        spellCheck="false"
        autoComplete="off"
      />

      <div className="mt-6 flex flex-wrap justify-between gap-4 text-gray-600 dark:text-gray-400 text-sm font-semibold">
        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300">
          <FiClock size={20} />
          <span>Time: {time}s</span>
        </div>

        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300">
          <FiZap size={20} />
          <span>WPM: {calculateWPM(userInput.length, time).toFixed(0)}</span>
        </div>

        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300">
          <FiCheckCircle size={20} />
          <span>Accuracy: {calculateAccuracy().toFixed(1)}%</span>
        </div>

        <button
          onClick={fetchSentence}
          aria-label="Restart Test"
          className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-200 transition-colors duration-300"
        >
          <FiRefreshCcw size={20} />
          <span>Restart</span>
        </button>
      </div>
    </section>
  );
}
