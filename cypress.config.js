// cypress.config.js
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // caminho padrão para os testes
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    baseUrl: 'https://kanban-dusky-five.vercel.app',
    setupNodeEvents(on, config) {
      // implementações de eventos se houver
    }
  }
})