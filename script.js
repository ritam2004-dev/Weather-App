document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getweatherbtn = document.getElementById("get-weather-button");
  const weatherInfo = document.getElementById("weather-info");
  const citynamedisplay = document.getElementById("city-name");
  const temperaturedisplay = document.getElementById("temperature");
  const descriptiondisplay = document.getElementById("description");
  const errormessagedisplay = document.getElementById("error-message");
  const toggleSwitch = document.getElementById("toggle-dark-mode");

  const API_KEY = "2fd03e58ec6bad700d6b4399a312df36";

  // 🌙 Dark Mode Toggle (switch)
  toggleSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", toggleSwitch.checked);
  });

  // 🌍 Detect user location automatically
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        try {
          const weatherdata = await fetchweatherbyCoords(lat, lon);
          displayweatherdata(weatherdata);
        } catch (error) {
          showError("Unable to fetch location weather.");
        }
      },
      () => {
        // If location denied → just wait for manual input
        console.log("Location access denied.");
      }
    );
  }

  // 📌 Manual search always works
  getweatherbtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) {
      showError("Please enter a city name");
      return;
    }
    try {
      const weatherdata = await fetchweatherdata(city);
      displayweatherdata(weatherdata);
    } catch (error) {
      showError(error.message);
    }
  });

  // 🌐 Fetch weather by city name
  async function fetchweatherdata(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    return await response.json();
  }

  // 🌐 Fetch weather by coordinates
  async function fetchweatherbyCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Unable to fetch weather by location");
    return await response.json();
  }

  // 🌤️ Emoji helper
  function getWeatherEmoji(description) {
    description = description.toLowerCase();
    if (description.includes("clear")) return "☀️";
    if (description.includes("cloud")) return "⛅";
    if (description.includes("rain")) return "🌧️";
    if (description.includes("thunder")) return "⛈️";
    if (description.includes("snow")) return "❄️";
    return "🌍";
  }

  // 🖥️ Display weather
  function displayweatherdata(data) {
    weatherInfo.classList.remove("hidden");
    weatherInfo.classList.add("show");
    errormessagedisplay.classList.add("hidden");

    const emoji = getWeatherEmoji(data.weather[0].description);

    citynamedisplay.textContent = `${data.name} ${emoji}`;
    temperaturedisplay.textContent = `${data.main.temp} °C`;
    descriptiondisplay.textContent = data.weather[0].description;
  }

  // 🚨 Error handler
  function showError(errorMessage = "City not found") {
    weatherInfo.classList.add("hidden");
    errormessagedisplay.classList.remove("hidden");
    errormessagedisplay.classList.add("show");
    errormessagedisplay.textContent = errorMessage;
  }
});