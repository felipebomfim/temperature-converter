/**
 * Funções puras de conversão de temperatura.
 * Fórmulas: Celsius ↔ Fahrenheit (×1.8 +32), Celsius ↔ Kelvin (+273.15)
 */

export function celsiusToFahrenheit(celsius) {
	return celsius * 1.8 + 32;
}

export function celsiusToKelvin(celsius) {
	return celsius + 273.15;
}

export function fahrenheitToCelsius(fahrenheit) {
	return (fahrenheit - 32) / 1.8;
}

export function fahrenheitToKelvin(fahrenheit) {
	return fahrenheitToCelsius(fahrenheit) + 273.15;
}

export function kelvinToCelsius(kelvin) {
	return kelvin - 273.15;
}

export function kelvinToFahrenheit(kelvin) {
	return celsiusToFahrenheit(kelvinToCelsius(kelvin));
}
