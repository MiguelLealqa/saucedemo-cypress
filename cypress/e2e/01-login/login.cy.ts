import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 1 - Login', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('CT-LOG-01-Login com credencias validas' , () => {

    cy.get('[data-test="username"]').type(dados.usuarioPadrao)
    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
  });


it('CT-LOG-02-Login com usuario e senha em branco' , () => {

    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /username/i).should('be.visible')

  });

  it('CT-LOG-03-Login preenchendo apenas o usuario' , () => {

    cy.get('[data-test="username"]').type(dados.usuarioPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /password/i).should('be.visible')

  });

  it('CT-LOG-04-Login preenchendo apenas a senha' , () => {

    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /username/i).should('be.visible')

  });

   it('CT-LOG-05-Login com usuario inexistente' , () => {

    cy.get('[data-test="username"]').type('invalido')
    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /match/i).should('be.visible')
  });

   it('CT-LOG-06-Login com usuario valido e senha invalida' , () => {

    cy.get('[data-test="username"]').type(dados.usuarioPadrao)
    cy.get('[data-test="password"]').type('senha')
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /match/i).should('be.visible')
  });

  it('CT-LOG-07-Login com usuario bloqueado' , () => {

    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /locked/i).should('be.visible')
  });

  it('CT-LOG-08-Fechar o alerta de erro' , () => {

    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.contains('[data-test="error"]', /locked/i).should('be.visible')
    cy.get('[data-test="error-button"]').click()
    cy.get('[data-test="error"]').should('not.exist')
  });

  it('CT-LOG-09-Logout pelo menu lateral' , () => {

   cy.get('[data-test="username"]').type(dados.usuarioPadrao)
    cy.get('[data-test="password"]').type(dados.senhaPadrao)
    cy.get('[data-test="login-button"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/')
  });

  it('CT-LOG-10-Campo senha mascara caracteres' , () => {

   
    cy.get('[data-test="password"]').should('have.attr' , 'type' , 'password')
   
  });

  it('CT-LOG-11- Acessar o inventario diretamente sem login' ,() => {

   cy.visit('https://www.saucedemo.com/inventory.html', { failOnStatusCode: false })
   cy.contains('[data-test="error"]', /access/i).should('be.visible')
   cy.get('[data-test="error-button"]').click()
   cy.get('[data-test="error"]').should('not.exist')

  });

})

