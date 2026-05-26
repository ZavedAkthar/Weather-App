const apiKey = "3d48ceeace43ed2efa9538f2d4e0648e";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

async function getWeather(city){

    const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(apiUrl);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.innerText = data.name;

        temperature.innerText =
        `${Math.round(data.main.temp)}°C`;

        description.innerText =
        data.weather[0].description;

        humidity.innerText =
        `${data.main.humidity}%`;

        wind.innerText =
        `${data.wind.speed} km/h`;

        const iconCode = data.weather[0].icon;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    }

    catch(error){

        alert(error.message);
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value;

    if(city !== ""){
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        const city = cityInput.value;

        if(city !== ""){
            getWeather(city);
        }
    }
});

getWeather("Hyderabad");