# 😄 EmojiHub — Explore & Download Emojis

**EmojiHub** is a simple and interactive web application built with **React** that allows users to explore and download emojis **by category** and **file type** (PNG or SVG).  
It fetches data from a **public emoji API** and provides a clean, responsive interface for users to browse, filter, and download their favorite emojis.

---

## 🚀 Features

- 🎯 **Category-based Browsing:**  
  View emojis grouped by categories like Smileys, Animals, Food, Activities, and more.

- 🧩 **File Type Selection:**  
  Choose between **PNG** and **SVG** formats for high-quality emoji downloads.

- ⚡ **Public API Integration:**  
  Emoji data is fetched dynamically from a public API, ensuring an updated collection.

- 💻 **Responsive UI:**  
  Fully responsive design that adapts beautifully to all devices — desktop, tablet, and mobile.

- 📥 **One-click Download:**  
  Quickly download emojis in your preferred format.

---

## 🛠️ Tech Stack

| Technology               | Description                                      |
| ------------------------ | ------------------------------------------------ |
| **React.js**             | Frontend library for building the user interface |
| **CSS / Flexbox / Grid** | Used for responsive and structured layout        |
| **Public Emoji API**     | Source for fetching emoji data                   |
| **JavaScript (ES6+)**    | Logic and interactivity                          |

---

## 📂 Project Structure

### 📁 Folder & File Explanation

- **public/** → Contains the static assets and the main `index.html` file that React renders into.

- **src/** → This is the main source folder where all your React code lives.

  - **components/** → Contains all reusable React components:

    - 🧱 **Card.jsx** → Displays each emoji with details and download option.
    - 🎛️ **Select.jsx** → Contains dropdowns for selecting emoji category and file type (PNG/SVG).
    - 🎬 **Video.jsx** → Handles the video background shown at the top of the homepage.
    - 🏠 **HomePageNameAndDescriptions.jsx** → Displays the title and short description section of the homepage.

  - **App.js** → The main React component that connects all other components and handles the app logic like fetching emojis and rendering filtered results.

  - **styles.css** → Contains all styling for layout, responsiveness, and UI design.

  - **index.js** → Entry point of the React app — responsible for rendering the `<App />` component inside `index.html`.

- **package.json** → Holds project metadata, dependencies, and scripts (`npm start`, `npm run build`, etc.).

---

✅ **In short:**

- `App.js` = brain of your app
- `components/` = reusable building blocks
- `styles.css` = visual design
- `index.js` = starting point
- `public/` = static files

---

Would you like me to make this section include small **emoji icons and bullets** for even more visual clarity (like a modern GitHub-style README)?

## 🌐 API Reference

This app uses a public emoji API to fetch emoji data dynamically.

- **Base API (for PNG):**
  https://raw.githubusercontent.com/github/gemoji/master/db/emoji.json

- **Base API (for SVG):**
  https://www.emoji.family/api/emojis/{emoji}/fluent/svg

> 📝 **Note:** {emoji} represents the actual emoji you want to fetch or download.
> The URL pattern looks like this: https://www.emoji.family/api/emojis/${encodeURIComponent(emojiDetails.emoji)}/fluent/svg

Here, emojiDetails.emoji holds the real emoji character (for example, 😀), and encodeURIComponent() safely encodes it so the URL is readable by the server.
This ensures emojis with special characters are properly transmitted when making API requests.
