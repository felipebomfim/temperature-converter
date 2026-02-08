import { describe, it, expect } from "vitest";
import {
	celsiusToFahrenheit,
	celsiusToKelvin,
	fahrenheitToCelsius,
	fahrenheitToKelvin,
	kelvinToCelsius,
	kelvinToFahrenheit,
} from "./converter.js";

describe("Conversões a partir de Celsius", () => {
	it("converte 0°C para 32°F", () => {
		expect(celsiusToFahrenheit(0)).toBe(32);
	});

	it("converte 100°C para 212°F", () => {
		expect(celsiusToFahrenheit(100)).toBe(212);
	});

	it("converte -40°C para -40°F", () => {
		expect(celsiusToFahrenheit(-40)).toBe(-40);
	});

	it("converte 0°C para 273.15 K", () => {
		expect(celsiusToKelvin(0)).toBe(273.15);
	});

	it("converte 100°C para 373.15 K", () => {
		expect(celsiusToKelvin(100)).toBe(373.15);
	});
});

describe("Conversões a partir de Fahrenheit", () => {
	it("converte 32°F para 0°C", () => {
		expect(fahrenheitToCelsius(32)).toBe(0);
	});

	it("converte 212°F para 100°C", () => {
		expect(fahrenheitToCelsius(212)).toBe(100);
	});

	it("converte -40°F para -40°C", () => {
		expect(fahrenheitToCelsius(-40)).toBe(-40);
	});

	it("converte 32°F para 273.15 K", () => {
		expect(fahrenheitToKelvin(32)).toBe(273.15);
	});
});

describe("Conversões a partir de Kelvin", () => {
	it("converte 273.15 K para 0°C", () => {
		expect(kelvinToCelsius(273.15)).toBe(0);
	});

	it("converte 373.15 K para 100°C", () => {
		expect(kelvinToCelsius(373.15)).toBe(100);
	});

	it("converte 273.15 K para 32°F", () => {
		expect(kelvinToFahrenheit(273.15)).toBe(32);
	});

	it("converte 0 K para -459.67°F (zero absoluto)", () => {
		expect(kelvinToFahrenheit(0)).toBeCloseTo(-459.67, 1);
	});
});

describe("Consistência circular", () => {
	it("Celsius → Fahrenheit → Celsius retorna o valor original", () => {
		const original = 25;
		const result = fahrenheitToCelsius(celsiusToFahrenheit(original));
		expect(result).toBeCloseTo(original, 10);
	});

	it("Celsius → Kelvin → Celsius retorna o valor original", () => {
		const original = 25;
		const result = kelvinToCelsius(celsiusToKelvin(original));
		expect(result).toBeCloseTo(original, 10);
	});
});
