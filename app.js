const input = document.querySelector(".input");
const search = document.querySelector(".search");
const degree = document.querySelector(".degree");
const town = document.querySelector(".town");
const humidity = document.querySelector(".humidity-percent");
const wind = document.querySelector(".wind-percent");
const container = document.querySelector(".container-2");
const message = document.querySelector(".message");

let apiKey = "cb0089d0c795576a27bfebd6918e3b3c";

async function checkWeather(city) {
	try {
		let response = await fetch(
			`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
		);
		console.log(response);
		let data = await response.json();
		console.log(data);
		degree.innerHTML = Math.floor(data.main.temp) + "℃";
		town.innerHTML = data.name;
		humidity.innerHTML = data.main.humidity + "%";
		wind.innerHTML = data.wind.speed + " km/h";

		if (!response.ok) {
			throw new Error("City not found!");
		}
		container.style.display = "block";
	} catch (error) {
		console.log(error);
	}
}

search.addEventListener("click", () => {
	if (input.value === "") {
		message.innerHTML = "⚠️ Please enter a city name!";
	}
	checkWeather(input.value);

	input.value = "";
});
