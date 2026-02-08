/// <reference types="cypress" />

describe("Conversor de Temperatura", () => {
	beforeEach(() => {
		cy.visit("/");
	});

	it("exibe o título da página", () => {
		cy.contains("h1", "Conversor de Temperatura").should("be.visible");
	});

	it("exibe os três campos: Celsius, Fahrenheit e Kelvin", () => {
		cy.get("#celsius").should("be.visible");
		cy.get("#fahrenheit").should("be.visible");
		cy.get("#kelvin").should("be.visible");
	});

	it("converte de Celsius para Fahrenheit e Kelvin ao digitar e sair do campo", () => {
		cy.get("#celsius").type("0").blur();
		cy.get("#fahrenheit").should("have.value", "32.00");
		cy.get("#kelvin").should("have.value", "273.15");
	});

	it("converte 100°C para 212°F e 373.15K", () => {
		cy.get("#celsius").type("100").blur();
		cy.get("#fahrenheit").should("have.value", "212.00");
		cy.get("#kelvin").should("have.value", "373.15");
	});

	it("converte de Fahrenheit para Celsius e Kelvin", () => {
		cy.get("#fahrenheit").type("32").blur();
		cy.get("#celsius").should("have.value", "0.00");
		cy.get("#kelvin").should("have.value", "273.15");
	});

	it("converte de Kelvin para Celsius e Fahrenheit", () => {
		cy.get("#kelvin").type("273.15").blur();
		cy.get("#celsius").should("have.value", "0.00");
		cy.get("#fahrenheit").should("have.value", "32.00");
	});

	it("limpa todos os campos ao apagar o valor (campo vazio)", () => {
		cy.get("#celsius").type("10").blur();
		cy.get("#celsius").clear().blur();
		cy.get("#celsius").should("have.value", "");
		cy.get("#fahrenheit").should("have.value", "");
		cy.get("#kelvin").should("have.value", "");
	});
});
