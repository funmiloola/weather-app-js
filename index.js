const API_KEY = "daef41770455b449f9604a1448e5eb19";

const app = document.getElementById("app");
const skeleton = document.getElementById("skeleton");
const errorBox = document.getElementById("error");
const bgImage = document.getElementById("bg-image");

const tempEl = document.getElementById("temp");
const cityEl = document.getElementById("city");
const dateEl = document.getElementById("date");
const conditionText = document.getElementById("conditionText");
const detailsList = document.getElementById("detailsList");

const searchInput = document.getElementById("searchInput");
const searchInputMobile = document.getElementById("searchInputMobile");

function showLoading() {
  skeleton.classList.remove("hidden");
  app.classList.add("hidden");
  errorBox.classList.add("hidden");
}

function showError() {
  skeleton.classList.add("hidden");
  app.classList.add("hidden");
  errorBox.classList.remove("hidden");
}

function showApp() {
  skeleton.classList.add("hidden");
  errorBox.classList.add("hidden");
  app.classList.remove("hidden");
}

function getBackground(condition) {
  if (condition === "Clouds") return "/assets/Images/pexels-pixabay-209831.jpg";
  if (condition === "Rain")
    return "/assets/Images/valentin-muller-bWtd1ZyEy6w-unsplash (1).jpg";
  if (condition === "Snow")
    return "/assets/Images/aditya-vyas-PzhmEp_aDU4-unsplash.jpg";
  if (condition === "Clear")
    return "/assets/Images/grooveland-designs-zjoydJb17mE-unsplash.jpg";
  if (condition === "Thunderstorm")
    return "/assets/Images/max-larochelle-uu-Jw5SunYI-unsplash.jpg";
  return "/assets/Images/jonathan-bowers-BqKdvJ8a5TI-unsplash.jpg";
}

function fetchWeather(lat, lon, city) {
  showLoading();

  const url = city
    ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    : `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data.cod !== 200) throw new Error();
      renderWeather(data);
      showApp();
    })
    .catch(() => {
      showError();
    });
}

function renderWeather(data) {
  bgImage.src = getBackground(data.weather[0].main);

  tempEl.textContent = `${Math.round(data.main.temp)}°`;
  cityEl.textContent = data.name;

  const date = new Date(data.dt * 1000);
  dateEl.textContent =
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
    " - " +
    date.toLocaleDateString([], {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "2-digit",
    });

  conditionText.textContent = data.weather[0].description.toUpperCase();

  detailsList.innerHTML = `
    <li><span>Temp max</span><div><span>${data.main.temp_max}°</span><img src="Icons/Vector (15).svg"/></div></li>
    <li><span>Temp min</span><div><span>${data.main.temp_min}°</span><img src="Icons/Vector (16).svg"/></div></li>
    <li><span>Humidity</span><div><span>${data.main.humidity}%</span><img src="Icons/outline (3).svg"/></div></li>
    <li><span>Cloud</span><div><span>${data.clouds.all}%</span><img src="Icons/outline (1).svg"/></div></li>
    <li><span>Wind</span><div><span>${data.wind.speed} km/h</span><img src="/Icons/outline (2).svg"/></div></li>
  `;
}

function handleSearch(e) {
  if (e.key === "Enter" && e.target.value.trim()) {
    fetchWeather(null, null, e.target.value.trim());
    e.target.value = "";
  }
}

searchInput.addEventListener("keyup", handleSearch);
searchInputMobile.addEventListener("keyup", handleSearch);

navigator.geolocation.getCurrentPosition(
  (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
  showError
);
