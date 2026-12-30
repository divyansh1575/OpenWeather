
const apiKey = "Your-API-Key-Here"; // Replace with your actual API key of OpenWeatherMap.

if (!apiKey) {
  console.log("Missing WEATHER_API_KEY!");
  console.log("See 01-api-basics/01d-weather-todo.md for setup steps.");
  console.log(
    "Add WEATHER_API_KEY=your-key-here to your .env file and run again.",
  );
  process.exit(1);
}

document.getElementById("getWeather").addEventListener("click", async() => {
    const resultElement = document.getElementById("result");
    const city = document.getElementById("city").value.trim();
    if (!city) {
        resultElement.textContent = "Please enter a city name.";
        return;
    }

    const url = "https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+apiKey+"&units=metric";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            resultElement.textContent = response.status === 404
                ? "City not found. Check the spelling and try again."
                : "Weather unavailable. Please try again later.";
            return;
        }
        const data = await response.json();
        resultElement.textContent = ""; // Clear previous results
        const headerElement=document.createElement("h2");
        headerElement.textContent = "Weather Details";
            
        const cityElement=document.createElement("p");
        const longitudeElement=document.createElement("p");
        const latitudeElement=document.createElement("p");
        const mainElement=document.createElement("p");
        const temperatureElement=document.createElement("p");
        const feelsLikeElement=document.createElement("p");
        const minTemperatureElement=document.createElement("p");
        const maxTemperatureElement=document.createElement("p");
        const pressureElement=document.createElement("p");
        const humidityElement=document.createElement("p");
        
        cityElement.textContent = "City: "+data.name;
        longitudeElement.textContent = "Longitude: "+data.coord.lon;
        latitudeElement.textContent = "Latitude: "+data.coord.lat;
        mainElement.textContent = "Main: "+data.weather[0].main;
        temperatureElement.textContent = "Temperature: "+data.main.temp+"°C";
        feelsLikeElement.textContent = "Feels like: "+data.main.feels_like+"°C";
        minTemperatureElement.textContent = "Min temperature: "+data.main.temp_min+"°C";
        maxTemperatureElement.textContent = "Max temperature: "+data.main.temp_max+"°C";
        pressureElement.textContent = "Pressure: "+data.main.pressure+" bar";
        humidityElement.textContent = "Humidity: "+data.main.humidity+"%";

        resultElement.appendChild(headerElement);
        resultElement.appendChild(cityElement);
        resultElement.appendChild(longitudeElement);
        resultElement.appendChild(latitudeElement);
        resultElement.appendChild(mainElement);
        resultElement.appendChild(temperatureElement);
        resultElement.appendChild(feelsLikeElement);
        resultElement.appendChild(minTemperatureElement);
        resultElement.appendChild(maxTemperatureElement);
        resultElement.appendChild(pressureElement);
        resultElement.appendChild(humidityElement);
    } catch {
        resultElement.textContent = "Could not load weather. Check your connection and try again.";
    }
});
