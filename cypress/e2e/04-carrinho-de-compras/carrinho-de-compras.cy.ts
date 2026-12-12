import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 4 - Carrinho de Compras', () => {
  
  beforeEach(() => {
   
    cy.login(dados.usuarioPadrao, dados.senhaPadrao)

  })

  it('CT-CAR-01-Visualizar produto adicionado no carrinho', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bike Light' ).should('be.visible')

  })

  it('CT-CAR-02-Validar varios itens no carrinho', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
  
    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bike Light')
    .find('[data-test="inventory-item-price"]').should('have.text' , '$9.99')
    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bike Light')
    .find('[data-test="item-quantity"]').should('have.text' , '1')

    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bolt T-Shirt')
    .find('[data-test="inventory-item-price"]').should('have.text' , '$15.99')
    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bolt T-Shirt')
    .find('[data-test="item-quantity"]').should('have.text' , '1')
    
  })

  it('CT-CAR-03-Remover um item dentro do carrinho', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
  
    cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

  })
it('CT-CAR-04-Remover todos os itens do carrinho', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
  
    cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="remove-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

  })

  it('CT-CAR-05-Continuar comprando mantendo os itens', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')

     cy.get('[data-test="continue-shopping"]').click()
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
     cy.get('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click()
     cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '3')
    
  })

  it('CT-CAR-06-Persistencia do carrinho ao carregar', () => {
    
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.reload()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.contains('[data-test="inventory-item"]' , 'Sauce Labs Bike Light' ).should('be.visible')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
  })


  // BUG CONHECIDO com carrinho vazio o sistema avanca para o checkout
  // o esperado e bloquear o avanco e continuar na tela do carrinho
  // teste pulado com it skip ate a correcao remover o skip quando o bug for corrigido
  it.skip('CT-CAR-07-Avancar para o checkout com carrinho vazio', () => {
    
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    cy.get('[data-test="checkout"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
    
  })

    })



