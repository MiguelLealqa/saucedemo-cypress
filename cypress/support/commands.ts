/// <reference types="cypress" />

Cypress.Commands.add('login' , (usuario: string, senha: string) => {

    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type(usuario)
    cy.get('[data-test="password"]').type(senha)
    cy.get('[data-test="login-button"]').click()
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')

})

  

Cypress.Commands.add('checkout' , () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq', 'https://www.saucedemo.com/cart.html')
    cy.get('[data-test="checkout"]').click()
    cy.url().should('eq', 'https://www.saucedemo.com/checkout-step-one.html')
})

    declare global{
        namespace Cypress {
            interface Chainable {
                login(usuario: string, senha: string): Chainable<void> 
                checkout(): Chainable<void>
            }
        }

}

export{};