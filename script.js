const apikey = '429bfe2b517326a2b745e3c8d6a99b14';
const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

//listener on button to get city name
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
    }
});


//fucntion to fetch weather using api
function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log("City Weather Data:", data);
            if (data.cod == "404") {
                weatherInfo.innerHTML = "<p>City not found!</p>";
                return;
            }
            displayWeather(data);
        })
        .catch(err => {
            weatherInfo.innerHTML = "<p>Error fetching weather data.</p>";
            console.error(err);
        });
}

//fetch weather by coordinated
function fetchWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log("Location-based Weather:", data);
            displayWeather(data);
        })
        .catch(err => console.error("Error fetching location-based weather:", err));
}

//Display weather to screen by passing
function displayWeather(data) {
    const cityName = data.name;
    const country = data.sys.country;
    const temp = data.main.temp.toFixed(1);
    const feelsLike = data.main.feels_like.toFixed(1);
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const pressure = data.main.pressure;
    const clouds = data.clouds.all;
    const wind = data.wind.speed;
    const icon = data.weather[0].icon;
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    weatherInfo.innerHTML = `
        <h3>${cityName}, ${country}</h3>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
        <h1>${temp}°C</h1>
        <p class="text-capitalize">${description}</p>
        <p>Feels like: ${feelsLike}°C</p>
        <hr>
        <div class="row g-3 weather-details">
            <div class="col-6"><div class="weather-box">Humidity: ${humidity}%</div></div>
            <div class="col-6"><div class="weather-box">Clouds: ${clouds}%</div></div>
            <div class="col-6"><div class="weather-box">Wind: ${wind} m/s</div></div>
            <div class="col-6"><div class="weather-box">Pressure: ${pressure} hPa</div></div>
            <div class="col-6"><div class="weather-box">Sunrise: ${sunrise}</div></div>
            <div class="col-6"><div class="weather-box">Sunset: ${sunset}</div></div>
        </div>
    `;
}

//auto detect location for default location weather
document.addEventListener("DOMContentLoaded", function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                console.log(` Current Location: Lat=${lat}, Lon=${lon}`);
                fetchWeatherByCoords(lat, lon);
            },
            (error) => {
                console.log(" Location access denied. Showing default city.");
                console.log(`Error: ${error}`);
                fetchWeather("Pune");
            }
        );
    } else {
        console.log("Geolocation not supported.");
        fetchWeather("Pune"); 
    }
});
