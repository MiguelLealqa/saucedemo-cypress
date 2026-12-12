import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 3 - Detalhes do Produto', () => {
  
  beforeEach(() => {
   
    cy.login(dados.usuarioPadrao, dados.senhaPadrao)

  })

  it('CT-DET-01-Abrir detalhes clicando no nome', () => {
    
    cy.get('[data-test="item-4-title-link"]').should('have.text' , 'Sauce Labs Backpack').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory-item.html?id=4')

  })

  it('CT-DET-02-Abrir detalhes clicando na imagem', () => {
    
    cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]').click()
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory-item.html?id=4')

  })

  it('CT-DET-03-Consistencia entre vitrine e detalhes', () => {

      let nomeVitrine = ''

    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-name"]')
    .invoke('text')
    .then((nome) => {
      nomeVitrine = nome.trim()
    })

      let descricaoVitrine = ''

    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-desc"]')
    .invoke('text')
    .then((texto) => {
      descricaoVitrine = texto.trim()
    })

      let precoVitrine = ''

  cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-price"]')
    .invoke('text')
    .then((preco) => {
      precoVitrine = preco.trim()
    })

        
  cy.get('#item_4_title_link').click()
  cy.url().should('eq' , 'https://www.saucedemo.com/inventory-item.html?id=4')

  
  cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-name"]')
    .invoke('text')
    .then((nomeDetalhe) => {
      expect(nomeDetalhe.trim()).to.eq(nomeVitrine)
})
 
cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-desc"]')
    .invoke('text')
    .then((descricaoDetalhe) => {
      expect(descricaoDetalhe.trim()).to.eq(descricaoVitrine)
    })

  cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-price"]')
    .invoke('text')
    .then((precoDetalhe) => {
      expect(precoDetalhe.trim()).to.eq(precoVitrine)
    })

  })

  it('CT-DET-04-Adicionar ao carrinho pelos detalhes', () => {
    
    cy.get('[data-test="item-4-title-link"]').should('have.text' , 'Sauce Labs Backpack').click()
    cy.get('[data-test="add-to-cart"]').click()
    cy.get('[data-test="remove"]').should('be.visible')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

  })

  it('CT-DET-05-Remover do carrinho pelos detalhes', () => {
    
    cy.get('[data-test="item-4-title-link"]').should('have.text' , 'Sauce Labs Backpack').click()
    cy.get('[data-test="add-to-cart"]').click()
    cy.get('[data-test="remove"]').click()
    cy.get('[data-test="add-to-cart"]').should('be.visible')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

  })

  it('CT-DET-06-Voltar para a vitrine mantendo o carrinho', () => {
    
    cy.get('[data-test="item-4-title-link"]').should('have.text' , 'Sauce Labs Backpack').click()
    cy.get('[data-test="add-to-cart"]').click()
    cy.get('[data-test="remove"]').should('be.visible')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('[data-test="back-to-products"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')


  })


    })



