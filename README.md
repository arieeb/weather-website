# 🌤️ Weather Dashboard App

A modern and responsive Weather Dashboard built using **React.js** and the **OpenWeather API**.

This application allows users to search for any city and view real-time weather information including humidity, feels-like temperature, and wind speed.

---

## 🚀 Features

* 🌍 Search weather by city name
* 🌡️ Real-time temperature data (Celsius)
* 💧 Humidity information
* 💨 Wind speed details
* 🧊 Glassmorphism feature cards
* ☁️ Sky-themed responsive background
* ⚡ Error handling for invalid cities
* 🛡️ Safe API handling with async/await

---

## 🛠️ Tech Stack

* React.js (Functional Components + Hooks)
* CSS3 (Flexbox + Glassmorphism UI)
* OpenWeather API
* JavaScript (ES6+)

---

## 📸 UI Overview

* Clean sky background
* Centered search input
* Aesthetic weather button
* Three feature cards displayed side by side:

  * Humidity
  * Feels Like
  * Wind Speed

---

## 🔧 Installation & Setup

1. Clone the repository

```bash
git clone https://github.com/your-username/weather-dashboard.git
cd weather-dashboard
```

2. Install dependencies

```bash
npm install
```

3. Add your API key

Create a `.env` file in the root directory:

```env
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

4. Start the development server

```bash
npm start
```

---

## 🌐 API Used

OpenWeather Current Weather API

Endpoint used:

```
https://api.openweathermap.org/data/2.5/weather
```

---

## 📚 What I Learned

* Working with REST APIs
* Handling async operations using `fetch` and `await`
* Managing state using `useState`
* Defensive coding using optional chaining (`?.`) and nullish coalescing (`??`)
* Building responsive UI with CSS Flexbox

---

## 📈 Future Improvements

* 🌙 Dynamic background based on weather condition
* ⏳ Loading spinner
* 📱 Full mobile responsiveness optimization
* 📍 Auto-detect user location
* 🌤️ Display weather icons and temperature at top

---

## 👨‍💻 Author

Built with ❤️ by [Your Name]

---

⭐ If you like this project, feel free to star the repo!
