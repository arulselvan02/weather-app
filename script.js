document.addEventListener('DOMContentLoaded', () => {
    const API_KEY = "4a050e04164df616dbefc1c7343b2130";
    const cities = [
        "Delhi,IN",
        "Mumbai,IN",
        "Kolkata,IN",
        "Chennai,IN",
        "Bengaluru,IN",
        "Hyderabad,IN",
        "Ahmedabad,IN",
        "Jaipur,IN",
        "Pune,IN",
        "Lucknow,IN"
    ];
    const weatherContainer = document.getElementById('weather-container');
    const searchButton = document.getElementById('search-button');
    const locationInput = document.getElementById('location-input');

    async function getWeather(city) {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            const data = await res.json();

            const card = document.createElement('div');
            card.className = 'weather-card';

            const title = document.createElement('h2');
            title.textContent = `🌤 ${data.name}, ${data.sys.country}`;
            card.appendChild(title);

            const temp = document.createElement('p');
            temp.textContent = `Temp: ${data.main.temp}°C`;
            card.appendChild(temp);

            const weather = document.createElement('p');
            weather.textContent = `Weather: ${data.weather[0].description}`;
            card.appendChild(weather);

            const humidity = document.createElement('p');
            humidity.textContent = `Humidity: ${data.main.humidity}%`;
            card.appendChild(humidity);

            weatherContainer.appendChild(card);
        } catch (err) {
            console.error(`❌ Error fetching weather for ${city}:`, err);
            const card = document.createElement('div');
            card.className = 'weather-card';
            const title = document.createElement('h2');
            title.textContent = `Error fetching weather for ${city.split(',')[0]}`;
            card.appendChild(title);
            const errorMsg = document.createElement('p');
            errorMsg.textContent = 'Could not retrieve weather data.';
            card.appendChild(errorMsg);
            weatherContainer.appendChild(card);
        }
    }

    async function searchWeather() {
        const location = locationInput.value.trim();
        if (location) {
            weatherContainer.innerHTML = '';
            await getWeather(location);
        }
    }

    searchButton.addEventListener('click', searchWeather);

    locationInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            searchWeather();
        }
    });

    async function main() {
        for (const city of cities) {
            await getWeather(city);
        }
    }

    main();
});
