async function getWeather() {
    let city = document.getElementById("city").value;

    let apiKey = "d633d96ea9baa7f5652808661861dbad";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    if (data.cod == 200) {
        let temp = data.main.temp;
        let weather = data.weather[0].main;

        document.getElementById("result").innerText =
            `Temperature: ${temp}°C, Condition: ${weather}`;
    } else {
        document.getElementById("result").innerText = "City not found";
    }
}