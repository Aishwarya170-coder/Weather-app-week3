
const apiKey = "d14a47c0fa0d275e3ea8de3b2bf7324b";

async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("temperature").innerText =
    "Temperature: " + data.main.temp + " \u00B0C";

        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";

        document.getElementById("condition").innerText =
            "Condition: " + data.weather[0].description;

    } catch (error) {
        alert(error.message);
    }
}
