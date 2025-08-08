import React from "react";

export default function Leaderboard({ leaderboard }) {
  if (!leaderboard || leaderboard.length === 0)
    return (
      <div className="mt-12 text-center text-gray-600 dark:text-gray-400 px-4 sm:px-0">
        No scores yet. Try typing a test!
      </div>
    );

  return (
    <section className="mt-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-0">
      <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center sm:text-left">
        Leaderboard (Top 5)
      </h2>
      <ul className="space-y-4">
        {leaderboard.map(({ name, wpm, accuracy, timestamp }, idx) => (
          <li
            key={timestamp}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center
                       bg-gray-200 dark:bg-gray-800 p-4 rounded shadow-sm
                       hover:shadow-md transition-shadow duration-300"
          >
            <span className="font-semibold text-gray-900 dark:text-gray-100 mb-2 sm:mb-0">
              {idx + 1}. {name}
            </span>

            <div className="flex flex-wrap gap-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
              <span>
                <strong>WPM:</strong> {wpm}
              </span>
              <span>
                <strong>Accuracy:</strong> {accuracy.toFixed(1)}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
