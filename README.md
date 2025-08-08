# Typing Speed Test

A modern, fully responsive React application that measures your typing speed and accuracy in real-time. This app fetches random sentences from the Hipster Ipsum API (hardcoded) to provide dynamic typing challenges, while delivering live feedback on your Words Per Minute (WPM), accuracy, and elapsed time.

---

## Live Demo

Try the app live on Vercel: [https://typing-speed-test-orpin.vercel.app](https://typing-speed-test-orpin.vercel.app)

---

## Features

- **Real-time Typing Feedback:** Monitor your WPM, accuracy, and elapsed time live as you type.
- **Dynamic Sentences:** Fetches fresh sentences from the Hipster Ipsum API for diverse practice.
- **Dark/Light Mode Toggle:** Smoothly switch between themes with elegant gradient backgrounds.
- **Leaderboard:** Track and display your top 5 scores to motivate progress.
- **Responsive UI:** Optimized for mobile, tablet, and desktop devices with Tailwind CSS.
- **Clean & Accessible:** Utilizes React Icons and keyboard-friendly design for usability.

---

## Technology Stack

- **React 18** - UI library for building interactive interfaces
- **Tailwind CSS v3** - Utility-first CSS for rapid styling and responsiveness
- **React Icons** - Beautiful SVG icons for enhanced UI
- **Vite** - Fast development environment and build tool
- **Hipster Ipsum API** - Source of randomized sentences for typing tests

---

## Getting Started

### Prerequisites

- Node.js v16+
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/SRCarlo/typing-speed-test.git
   cd typing-speed-test
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and visit: [http://localhost:5173](http://localhost:5173)

---

## Usage

- Start typing the displayed sentence to begin the timer.
- Watch your live stats update in real time.
- Complete the sentence to receive a summary alert of your performance.
- Restart anytime using the restart button.
- Toggle between dark and light themes with the button in the header.
- Track your best scores on the leaderboard.

---

## Deployment

Build your app for production with:

```bash
npm run build
# or
yarn build
```

Deploy the static files found in the `dist` folder to any hosting provider like Vercel, Netlify, or GitHub Pages.

---

## Folder Structure

```
src/
 ├── components/
 │    ├── TypingTest.jsx         # Typing logic and UI
 │    ├── Leaderboard.jsx        # Leaderboard display
 │    └── Footer.jsx             # Footer with links and copyright
 ├── App.jsx                    # Root component with theme toggle
 ├── main.jsx                   # Entry point
 ├── index.css                  # Tailwind CSS base styles
```

---

## Contribution

Contributions, issues, and feature requests are welcome! Feel free to fork the project and submit pull requests.

---

## License

This project is licensed under the MIT License. © 2025 SRCarlo

---

## Contact

- GitHub: [https://github.com/SRCarlo](https://github.com/SRCarlo)
- Project Repository: [https://github.com/SRCarlo/Typing-Speed-Test](https://github.com/SRCarlo/Typing-Speed-Test)
- Email: asphaltshubhuu@gmail.com

---

Thank you for checking out the Typing Speed Test app! Improve your typing skills in style 🚀
