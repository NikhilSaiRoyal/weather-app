 const apiKey = "7d861085a7c5cee3ff72e8419f7f6d2b ";

function getWeather() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod !== 200) {
                alert("City not found or API key error");
                return;
            }

            document.getElementById("location").innerText = data.name;
            document.getElementById("temp").innerText =
                `Temperature: ${data.main.temp} °C`;
            document.getElementById("condition").innerText =
                `Weather: ${data.weather[0].description}`;
        })
        .catch(error => {
            alert("Network error");
        });
}
