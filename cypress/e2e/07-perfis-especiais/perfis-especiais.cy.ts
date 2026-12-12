import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 7 - Perfis especiais', () => {
  
  beforeEach(() => {
   
     cy.visit('https://www.saucedemo.com/')

  })

// BUG CONHECIDO-problem_user todas as imagens dos produtos vem iguais
// com o mesmo src do cachorro sl 404 mesmo sendo produtos diferentes
// o esperado e cada produto ter sua propria imagem
// teste pulado com it skip ate a correcao remover o skip quando o bug for corrigido

 it.skip('CT-ESP-01-Imagens dos produtos com problem_user', () => {

   cy.login(dados.usuarioProblem, dados.senhaPadrao)
   cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')

    
  let imagem1 = ''
      
    cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]',)
    .invoke('attr' , 'src')
    .then((link1) => {
      imagem1 = link1.trim()
    }) 

    let imagem2 = ''
      
    cy.get('[data-test="inventory-item-sauce-labs-bike-light-img"]',)
    .invoke('attr' , 'src')
    .then((link2) => {
      imagem2 = link2.trim()

      expect(imagem1).to.not.equal(imagem2)

    }) 
    
  });

// BUG CONHECIDO-problem_user a ordenacao Z A nao muda a ordem dos produtos
// a lista continua de A Z mesmo selecionando za no filtro
// o esperado e a ordem inverter para Z A
// teste pulado com it skip ate a correcao remover o skip quando o bug for corrigido

  it.skip('CT-ESP-02-Ordenacao com problem_user', () => {

   cy.login(dados.usuarioProblem, dados.senhaPadrao)
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')

    //Filtro invertendo a ordem alfabetica para Z - A

     cy.get('[data-test="product-sort-container"]').select('za')

      const nomes = []

        cy.get('[data-test="inventory-item-name"]').each(($produto) => {
          nomes.push($produto.text());
          }).then(() => {

            const nomesEmOrdem = nomes.slice().sort().reverse();

            expect(nomes).to.deep.equal(nomesEmOrdem);

          })

 });

// BUG CONHECIDO-problem_user o campo Last Name do checkout nao aceita o valor digitado
// o have value falha porque o campo fica vazio ou diferente do sobrenome informado
// o esperado e aceitar o sobrenome e avancar para a etapa dois do checkout
// teste pulado com it skip ate a correcao remover o skip quando o bug for corrigido

  it.skip('CT-ESP-03-Checkout com problem_user', () => {

     cy.login(dados.usuarioProblem, dados.senhaPadrao)
     cy.checkout()
     cy.get('[data-test="firstName"]').type(dados.checkout.nome)
     cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
     cy.get('[data-test="lastName"]').should('have.value' , dados.checkout.sobrenome)
     cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
     cy.get('[data-test="continue"]').click()
     cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-two.html')

 });

// performance glitch user apresenta grande demora para carregar alguns pontos
// mesmo lento o fluxo completo de compra funciona e o teste passa
// em caso de erro por timeout basta aumentar o timeout 

 it('CT-ESP-04-Fluxo completo com performance_glitch_user', () => {

     cy.login(dados.usuarioPerformance, dados.senhaPadrao)
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
     cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
     cy.get('[data-test="shopping-cart-link"]').click()
     cy.get('[data-test="checkout"]').click()
    
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-complete.html')
    
    cy.get('[data-test="back-to-products"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
 });


// BUG CONHECIDO-error_user ao clicar em "Remove" o app dispara
// a excecao Failed to remove item from cart e o item continua no carrinho
// com o badge em 1 o esperado e remover o item e o badge sumir
// teste pulado com it skip ate a correcao remover o skip quando o bug for corrigido
// observacao esse usuario apresenta outras falhas como no campo Last Name do checkout
 it.skip('CT-ESP-05-Remover item com error_user', () => {

     cy.login(dados.usuarioError, dados.senhaPadrao)
     cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
     cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
     cy.get('[data-test="remove-sauce-labs-backpack"]').click()
     cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
     cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
     cy.get('[data-test="shopping-cart-link"]').click()
     cy.get('[data-test="checkout"]').click()
    
 });

//BUG CONHECIDO-visual_user layout quebrado na vitrine
// precos aleatorios diferentes do padrao imagem da mochila trocada
// icone do carrinho deslocado filtro cortado na direita
// e botao Add to cart vazando para fora do card
// regressao visual de verdade pede ferramenta de screenshot como Percy
// evidencia visual documentada com print no README
// teste pulado com it skip ate ter ferramenta visual no projeto

it.skip('CT-ESP-06-Layout com visual_user', () => {
  cy.login(dados.usuarioVisual, dados.senhaPadrao)
  cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')
  cy.get('[data-test="inventory-list"]').should('be.visible')
  cy.get('[data-test="shopping-cart-link"]').should('be.visible')
  cy.screenshot('visual-user-vitrine')
})

})

