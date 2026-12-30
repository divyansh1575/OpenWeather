# OpenWeather

A simple Weather App built with HTML, CSS, and vanilla JavaScript that fetches and displays live weather details for any city using the [OpenWeatherMap API](https://openweathermap.org/api).

## Features

- Search current weather by city name
- Automatically clears previous results when searching a new city
- Displays detailed weather information:
  - City name
  - Coordinates (Longitude & Latitude)
  - Weather condition (`Main`)
  - Temperature & Feels Like (°C)
  - Min & Max Temperature (°C)
  - Pressure
  - Humidity (%)

## Tech Stack

- HTML5
- CSS3
- JavaScript (Fetch API, `async`/`await`)
- [OpenWeatherMap Current Weather API](https://openweathermap.org/current)

## Project Structure

```text
OpenWeather/
├── index.html        # App layout and form elements
├── script.js         # API fetching and DOM updates
├── style.css         # Stylesheet (ready for custom styling)
├── README.md         # Project documentation
└── contributions.md  # Guide for contributors
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/divyansh1575/OpenWeather.git
cd OpenWeather
```

### 2. Get an OpenWeatherMap API key

1. Create a free account at [OpenWeatherMap](https://openweathermap.org/).
2. Generate an API key from your [API Keys page](https://home.openweathermap.org/api_keys).

### 3. Add your API key

Open `script.js` and replace the placeholder on line 2 with your own key:

```js
const apiKey = "Your-API-Key-Here";
```

> **Important:** Never commit your real API key or `.env` file to GitHub. Keep your key local when testing, and consider moving API requests to a backend server before deploying publicly.

### 4. Run the app

Open `index.html` directly in your web browser (or run it with a local server such as the **Live Server** extension in VS Code).

Enter a city name and click **Get Weather**.
Blank searches show a prompt without sending a request. If the city is not found, check the spelling. A separate message appears when the weather service or network is unavailable.

## Planned Improvements

- Add styling in `style.css` and link it in `index.html`
- Update the pressure unit label from `bar` to `hPa` (the unit returned by OpenWeatherMap)
- Remove the leftover Node-only `process.exit(1)` call in `script.js`
- Show a loading state while fetching weather data
- Add URL encoding (`encodeURIComponent`) for city names with spaces

## Contributing

Contributions are welcome! Please read [contributions.md](contributions.md) to get started.
