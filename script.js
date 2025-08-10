document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("input-conatiner");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temparatureDisplay = document.getElementById("temparature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");
  const weatherIcon = document.getElementById("weather-icon");
  const img = document.createElement("img");

  const API_KEY = "bc76567cfeeb46a7b2d62558250908";

  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;
    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;
    const response = await fetch(url);

    console.log("Status:", response.status);
    const data = await response.json();
    console.log("API response:", data);

    if (data.error) {
      throw new Error(data.error.message);
    }

    return data;
  }
  function displayWeatherData(data) {
    // Format date & time nicely
    const localTime = new Date(data.location.localtime).toLocaleString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );

    // Inject into HTML
    weatherInfo.innerHTML = `
    <div style="padding: 15px; background: linear-gradient(135deg, #74ABE2, #5563DE); color: white; border-radius: 12px; font-family: Arial, sans-serif; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
      
      <h2 style="margin: 0;">${data.location.name}, ${data.location.region}, ${data.location.country}</h2>
      <p style="margin: 4px 0; font-size: 14px;">${localTime}</p>
      
      <div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
        <img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}" />
        <div>
          <h1 style="margin: 0; font-size: 36px;">${data.current.temp_c}°C</h1>
          <p style="margin: 0; font-size: 14px;">Feels like: ${data.current.feelslike_c}°C</p>
          <p style="margin: 0; font-size: 14px;">${data.current.condition.text}</p>
        </div>
      </div>

      <hr style="margin: 10px 0; border: 0; border-top: 1px solid rgba(255,255,255,0.3);" />

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; font-size: 14px;">
        <p>🌬 Wind: ${data.current.wind_kph} kph (${data.current.wind_dir})</p>
        <p>💨 Gusts: ${data.current.gust_kph} kph</p>
        <p>💧 Humidity: ${data.current.humidity}%</p>
        <p>☁ Cloud Cover: ${data.current.cloud}%</p>
        <p>🌞 UV Index: ${data.current.uv}</p>
        <p>👁️ Visibility: ${data.current.vis_km} km</p>
        <p>📏 Pressure: ${data.current.pressure_mb} mb</p>
        <p>🌧 Precipitation: ${data.current.precip_mm} mm</p>
        <p>🔥 Heat Index: ${data.current.heatindex_c}°C</p>
        <p>💧 Dew Point: ${data.current.dewpoint_c}°C</p>
      </div>
    </div>
  `;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function showError() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
});
