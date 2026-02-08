import {
	celsiusToFahrenheit,
	celsiusToKelvin,
	fahrenheitToCelsius,
	fahrenheitToKelvin,
	kelvinToCelsius,
	kelvinToFahrenheit,
} from "./converter.js";

const celsiusEl = document.getElementById("celsius");
const fahrenheitEl = document.getElementById("fahrenheit");
const kelvinEl = document.getElementById("kelvin");

function computeTemp(event) {
	const currentValue = +event.target.value;

	if (currentValue === 0 && event.target.value !== "0") {
		clearAll();
		return;
	}

	if (isNaN(currentValue) || event.target.value === "") {
		clearAll();
		return;
	}

	const format = (n) => n.toFixed(2);

	switch (event.target.name) {
		case "celsius":
			kelvinEl.value = format(celsiusToKelvin(currentValue));
			fahrenheitEl.value = format(celsiusToFahrenheit(currentValue));
			break;
		case "fahrenheit":
			celsiusEl.value = format(fahrenheitToCelsius(currentValue));
			kelvinEl.value = format(fahrenheitToKelvin(currentValue));
			break;
		case "kelvin":
			celsiusEl.value = format(kelvinToCelsius(currentValue));
			fahrenheitEl.value = format(kelvinToFahrenheit(currentValue));
			break;
		default:
			break;
	}
}

function clearAll() {
	celsiusEl.value = "";
	fahrenheitEl.value = "";
	kelvinEl.value = "";
}

document
	.querySelectorAll(
		'input[name="celsius"], input[name="fahrenheit"], input[name="kelvin"]'
	)
	.forEach((input) => input.addEventListener("change", computeTemp));
