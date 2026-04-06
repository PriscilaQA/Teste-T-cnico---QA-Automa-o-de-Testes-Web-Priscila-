// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Comando customizado para login com sessão, reutilizado em vários testes
Cypress.Commands.add('loginAsUser', (userEmail, userPassword) => {
  cy.session([userEmail, userPassword], () => {
    cy.visit('https://magento2-demo.magebit.com/customer/account/login/')
    cy.get('#email').type(userEmail)
    cy.get('#pass').type(userPassword)
    cy.get('#send2').click()
    cy.contains('Welcome,', { timeout: 15000 }).should('be.visible')
  })
})