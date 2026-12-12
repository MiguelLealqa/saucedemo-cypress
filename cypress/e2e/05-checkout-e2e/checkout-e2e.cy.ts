import dados from "../../fixtures/dados-saucedemo.json";

describe('Modulo 5 - Checkout e Fluxo e2e', () => {
  
  beforeEach(() => {
   
    cy.login(dados.usuarioPadrao, dados.senhaPadrao)
  })

  it('CT-CHK-01-Avancar com todos campos em branco', () => {
    
    cy.checkout()
    cy.get('[data-test="continue"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-one.html')
    cy.contains('.error-message-container', /First Name/i).should('be.visible')
      
  })

 it('CT-CHK-02-Avancar preenchendo apenas o nome', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="continue"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-one.html')
    cy.contains('.error-message-container', /Last Name/i).should('be.visible')
      
  })

  it('CT-CHK-03- Avancar sem o codigo postal', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="continue"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-one.html')
    cy.contains('.error-message-container', /Postal Code/i).should('be.visible')
      
  })

  it('CT-CHK-04-Fechar a mensagem de erro do checkout', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error-button"]').click()
    cy.get('[data-test="error-button"]').should('not.exist')
 
  })

  it('CT-CHK-05-Cancelar na etapa 1 do checkout', () => {
    
    cy.checkout()
    cy.get('[data-test="cancel"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
      
  })

  it('CT-CHK-06-Fluxo completo de compra com 1 produto', () => {
    
   // Captura o preco da vitrine para comparar nas proximas etapas

    let precoVitrine = ''

    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-price"]')
    .invoke('text')
    .then((preco) => {
      precoVitrine = preco.trim()
    })
    
    // Adiciona o produto ao carrinho e navega para o carrinho
 
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    cy.get('[data-test="shopping-cart-link"]').click()

    // Valida que o item e o preco persistem no carrinho

    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')
    
    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
      .find('[data-test="inventory-item-price"]')
      .invoke('text')
      .then((precoDetalhe) => {
        expect(precoDetalhe.trim()).to.eq(precoVitrine)
        })

    // Checkout etapa 1: preenche os dados e avanca

    cy.get('[data-test="checkout"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-one.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()

    // Checkout etapa 2: valida o subtotal com o preco da vitrine

    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-two.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

    cy.contains('[data-test="checkout-summary-container"]' , 'Price Total')
    .find('[data-test="subtotal-label"]')
    .invoke('text')
      .then((subTotal) => {

        const valorLimpo = subTotal.replace('Item total: ', '').trim()

        expect(valorLimpo).to.eq(precoVitrine)
        }) 

    // Finaliza a compra e valida a confirmacao, o retorno e o logout
    cy.get('[data-test="finish"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-complete.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

    cy.get('[data-test="title"]').should('contain' , 'Complete')
    cy.get('[data-test="back-to-products"]').click()

    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    
    cy.url().should('eq' , 'https://www.saucedemo.com/')
      
  })

  it('CT-CHK-07-Fluxo completo com vários produtos validando valores', () => {
    
   // Captura o preco da vitrine para comparar nas proximas etapas

    let precoVitrineMochila = 0

    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Backpack')
    .find('[data-test="inventory-item-price"]')
    .invoke('text')
    .then((preco) => {

      precoVitrineMochila = parseFloat(preco.replace('$' , ''))
 
    })

     let precoVitrineBike = 0

    cy.contains('[data-test="inventory-item"]', 'Sauce Labs Bike Light')
    .find('[data-test="inventory-item-price"]')
    .invoke('text')
    .then((preco) => {

      precoVitrineBike = parseFloat(preco.replace('$' , ''))
      
    })

    // Adiciona o produto ao carrinho e navega para o carrinho
 
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '2')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/cart.html')
    
    // Checkout etapa 1: preenche os dados e avanca

    cy.get('[data-test="checkout"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-one.html')
    
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()

    // Checkout etapa 2: valida o subtotal com o preco da vitrine

    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-two.html')
    
    // Calcular sub total
    cy.contains('[data-test="checkout-summary-container"]' , 'Price Total')
    .find('[data-test="subtotal-label"]')
    .invoke('text')
      .then((subTotal) => {

      const precoVitrine = precoVitrineBike + precoVitrineMochila
      const valorLimpo = parseFloat(subTotal.replace('Item total: ', '').replace('$', '').trim())
       
        expect(valorLimpo).to.eq(precoVitrine)
        }) 

// Calcular taxa
    cy.contains('[data-test="checkout-summary-container"]' , 'Price Total')
    .find('[data-test="tax-label"]')
    .invoke('text')
      .then((tax) => {

      const precoVitrine = precoVitrineBike + precoVitrineMochila

      const valorTaxa = parseFloat((precoVitrine * 0.08).toFixed(2))

      const valorLimpo = parseFloat(tax.replace('Tax: ', '').replace('$', '').trim())
       
        expect(valorLimpo).to.eq(valorTaxa)

        //taxa e 8% do precoVitrine
        }) 

// Calcular total
    cy.contains('[data-test="checkout-summary-container"]' , 'Price Total')
    .find('[data-test="total-label"]')
    .invoke('text')
      .then((total) => {

      const precoVitrine = precoVitrineBike + precoVitrineMochila

      const valorTaxa = parseFloat((precoVitrine * 0.08).toFixed(2))

      const valorTotal = parseFloat((precoVitrine + valorTaxa).toFixed(2))

      const valorLimpo = parseFloat(total.replace('Total: ', '').replace('$', '').trim())

      expect(valorLimpo).to.eq(valorTotal)

        }) 

    // Finaliza a compra e valida a confirmacao, o retorno e o logout

    cy.get('[data-test="finish"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-complete.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

    cy.get('[data-test="title"]').should('contain' , 'Complete')
    cy.get('[data-test="back-to-products"]').click()

    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    
    cy.url().should('eq' , 'https://www.saucedemo.com/')
      
  })

  it('CT-CHK-08-Informacoes de pagamento e entrega', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-step-two.html')

    cy.get('[data-test="payment-info-value"]')
      .should('contain' , 'SauceCard #31337')
    cy.get('[data-test="shipping-info-value"]')
      .should('contain' , 'Free Pony Express Delivery!')
  })

   it('CT-CHK-09-Cancelar na etapa 2 do checkout', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()

    cy.get('[data-test="cancel"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('have.text' , '1')

   })

    it('CT-CHK-10-Tela final e botao de gerar PDF', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-complete.html')
    cy.get('[data-test="complete-header"]').should('contain' ,'Thank you for your order!')
  
    cy.get('[data-test="generate-pdf-order"]').should('be.visible').click()
    cy.get('[data-test="back-to-products"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    })

    it('CT-CHK-11-Voltar para a vitrine pelo botao Back Home', () => {
    
    cy.checkout()
    cy.get('[data-test="firstName"]').type(dados.checkout.nome)
    cy.get('[data-test="lastName"]').type(dados.checkout.sobrenome)
    cy.get('[data-test="postalCode"]').type(dados.checkout.cep)
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/checkout-complete.html')
    
    cy.get('[data-test="back-to-products"]').click()
    cy.url().should('eq' , 'https://www.saucedemo.com/inventory.html')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    })
  
  })

   



