# Conversor de Temperatura

Aplicação web para converter temperaturas entre **Celsius**, **Fahrenheit** e **Kelvin**. Ao digitar em um dos campos, os outros são atualizados automaticamente.

## Como usar

1. Instale as dependências (opcional, só necessário para rodar os testes):

    ```bash
    npm install
    ```

2. Abra o `index.html` no navegador ou sirva a pasta com um servidor local, por exemplo:

    ```bash
    npx serve .
    ```

3. Digite um valor em qualquer um dos campos (Celsius, Fahrenheit ou Kelvin) e pressione Enter ou saia do campo para ver as conversões.

## Testes

### Testes unitários (Vitest)

-   Rodar uma vez:
    ```bash
    npm test
    ```
-   Rodar em modo watch:
    ```bash
    npm run test:watch
    ```

### Testes E2E (Cypress)

-   Rodar os testes E2E em modo headless (sobe o servidor, roda os testes e encerra):
    ```bash
    npm run test:e2e
    ```
-   Abrir a interface interativa do Cypress para debugar ou rodar um spec:
    ```bash
    npm run cypress:open
    ```
    Antes, inicie o servidor em outro terminal: `npm start`.

## Tecnologias

-   HTML, CSS e JavaScript (ES modules)
-   Vitest para testes unitários
-   Cypress para testes E2E

## Estrutura

-   `converter.js` — funções puras de conversão (Celsius ↔ Fahrenheit ↔ Kelvin)
-   `converter.test.js` — testes das funções de conversão
-   `index.html` — página do conversor
-   `index.js` — lógica da interface (eventos e atualização dos campos)
-   `style.css` — estilos da página
-   `cypress.config.js` — configuração do Cypress
-   `cypress/e2e/` — specs de testes E2E
-   `cypress/support/` — comandos e suporte do Cypress
