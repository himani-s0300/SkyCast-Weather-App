# SkyCast – Weather Application

## Project Overview

SkyCast is a weather application developed using React and Vite. It allows users to check current weather information for different cities around the world. The application retrieves live weather data through the OpenWeather API and displays temperature, humidity, and weather conditions.

## Features

- View current weather information.
- Select from six different cities.
- Display temperature in Celsius or Fahrenheit.
- Switch between light mode and dark mode.
- Save user preferences using Local Storage.
- Navigate between Home, About, and Contact pages.
- Submit a contact form with basic input validation.
- Responsive layout for different screen sizes.

## Technologies Used

- React – Building the user interface.
- Vite – Development environment and build tool.
- JavaScript – Application functionality.
- CSS – Styling and responsive design.
- React Router – Page navigation.
- OpenWeather API – Live weather information.
- Local Storage – Saving user preferences.

## Project Structure

```text
Weather-App/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── WeatherCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the project root directory.

5. Add your OpenWeather API key:

```env
VITE_OPENWEATHER_API_KEY=YOUR_API_KEY
```

6. Start the development server:

```bash
npm run dev
```

7. Open the local URL displayed in the terminal.

## API Information

SkyCast uses the OpenWeather Current Weather API to retrieve weather information based on the selected city.

Website: https://openweathermap.org/api

## Author

Weather App Project

## Project Purpose

This project was developed as part of a React application assignment to practice API integration, React components, state management, routing, and Local Storage.
