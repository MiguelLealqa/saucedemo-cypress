import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 6 - Menu Lateral e rodape', () => {
  
  beforeEach(() => {
   
    cy.login(dados.usuarioPadrao, dados.senhaPadrao)

  })

   it('CT-NAV-01-Abrir e fechar o menu lateral', () => {
    
    cy.get('#react-burger-menu-btn').click()
    cy.get('#inventory_sidebar_link').should('be.visible')
    cy.get('#logout_sidebar_link').should('be.visible')
    cy.get('#react-burger-cross-btn').click()
    cy.get('#inventory_sidebar_link').should('not.visible')
    cy.get('#logout_sidebar_link').should('not.visible')
    
  })

  it('CT-NAV-02-Navegar do carrinho e do checkout para a vitrine', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('[data-test="shopping-cart-link"]').click()


     cy.get('#react-burger-menu-btn').click()
     cy.get('#logout_sidebar_link').should('be.visible')
     cy.get('#inventory_sidebar_link').should('be.visible').click()
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
     cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

     cy.get('[data-test="shopping-cart-link"]').click()
     cy.get('[data-test="checkout"]').click()

     cy.get('[data-test="firstName"]').type(dados.checkout.nome)
     cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
     cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
     cy.get('[data-test="continue"]').click()
     cy.get('#react-burger-menu-btn').click()
     cy.get('#logout_sidebar_link').should('be.visible')
     cy.get('#inventory_sidebar_link').should('be.visible').click()
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
     cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
     
  })

  it('CT-NAV-03-Opcao About no menu lateral', () => {
    
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="about-sidebar-link"]').should('be.visible').click()
    cy.url().should('eq' , 'https://saucelabs.com/')

  })

  it('CT-NAV-04-Reset app State com itens no carrinho', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="reset-sidebar-link"]').should('be.visible').click()
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    cy.get('#react-burger-cross-btn').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
  })

   it('CT-NAV-05-Submenu do catálogo dinamico', () => {
    
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="dynamic-catalog-sidebar-link"]').click()
    cy.get('[data-test="dynamic-catalog-lazy-load-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/dynamic-catalog-lazy-load.html')
    cy.get('.title').should('be.visible')

    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="dynamic-catalog-sidebar-link"]').click()
    cy.get('[data-test="dynamic-catalog-spinner-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/dynamic-catalog-spinner.html')
    cy.get('.title').should('be.visible')

    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="dynamic-catalog-sidebar-link"]').click()
    cy.get('[data-test="dynamic-catalog-slider-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/dynamic-catalog-slider.html')
    cy.get('.title').should('be.visible')
  })

 it('CT-NAV-06-Links sociais no rodape', () => {
    
    cy.get('[data-test="social-x"]').should('have.attr' , 'href' , 'https://x.com/saucelabs')
      .and('be.visible')
    cy.get('[data-test="social-facebook"]').should('have.attr' , 'href' , 'https://www.facebook.com/saucelabs')
      .and('be.visible')
    cy.get('[data-test="social-linkedin"]').should('have.attr' , 'href' , 'https://www.linkedin.com/company/sauce-labs/')
      .and('be.visible')
  }) 

  it('CT-NAV-07-Texto de copyright no rodape', () => {
    
    cy.get('[data-test="footer-copy"]')
    .should('contain' , '2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy')
    .and('be.visible')
    
  }) 

})