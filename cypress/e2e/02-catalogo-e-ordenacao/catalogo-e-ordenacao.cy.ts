import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 2 - Catalogo e Ordenacao', () => {
  
  beforeEach(() => {
   
    cy.login(dados.usuarioPadrao, dados.senhaPadrao)

  })

  it('CT-CAT-01-Exibicao dos 6 produtos na vitrine', () => {
    
    cy.get('[data-test="inventory-item"]').should('have.length' , 6)

  })


  it('CT-CAT-02-Ordenacao padrao', () => {
    
    const nomes: string[] = []

    cy.get('[data-test="inventory-item-name"]').each(($produto) =>{
      nomes.push($produto.text());
     }).then(() => {

      const nomesEmOrdem = nomes.slice().sort();

      expect(nomes).to.deep.equal(nomesEmOrdem)

    })

    })

    it('CT-CAT-03-Ordenacao por nome de Z a A', () => {

      cy.get('[data-test="product-sort-container"]').select('za')

      const nomes = []

      cy.get('[data-test="inventory-item-name"]').each(($produto) => {
        nomes.push($produto.text());
         }).then(() => {

          const nomesEmOrdem = nomes.slice().sort().reverse();

           expect(nomes).to.deep.equal(nomesEmOrdem);

         })
    })

     it('CT-CAT-04-Ordenacao por preco do menor para o maior', () => {

      cy.get('[data-test="product-sort-container"]').select('lohi')

      const precos = []

      cy.get('[data-test="inventory-item-price"]').each(($produto) => {
        const valorLimpo = parseFloat($produto.text().replace('$' , ''))
        precos.push(valorLimpo);
        
         }).then(() => {

          const valorLimpo = precos.slice().sort((a, b) => a - b);
          
             expect(precos).to.deep.equal(valorLimpo);

         })
    })

     it('CT-CAT-05-Ordenacao por preco do maior para o menor', () => {

      cy.get('[data-test="product-sort-container"]').select('hilo')

      const precos = []

      cy.get('[data-test="inventory-item-price"]').each(($produto) => {
        const valorLimpo = parseFloat($produto.text().replace('$' , ''))
        precos.push(valorLimpo);
        
         }).then(() => {

          const valorLimpo = precos.slice().sort((a, b) => b - a);
          
             expect(precos).to.deep.equal(valorLimpo);

         })
    })

it('CT-CAT-06-Adicionar 1 produto ao carrinho pela vitrine', () => {

      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="remove-sauce-labs-backpack"]')
      .should('be.visible')
      .and('contain' , 'Remove')

      cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
      
    })

    it('CT-CAT-07-Adicionar 2 produtos ao carrinho pela vitrine', () => {

      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="remove-sauce-labs-backpack"]')
      .should('be.visible')
      .and('contain' , 'Remove')
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
      cy.get('[data-test="remove-sauce-labs-bike-light"]')
      .should('be.visible')
      .and('contain' , 'Remove')

      cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')

      })

      it('CT-CAT-08-Remover produto pela vitrine', () => {

      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="remove-sauce-labs-backpack"]').click( )
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('be.visible')

      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
      cy.get('[data-test="remove-sauce-labs-bike-light"]').click()
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').should('be.visible')
      
      cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

    

      })
    })



