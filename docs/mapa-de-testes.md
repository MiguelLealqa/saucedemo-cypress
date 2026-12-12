# Mapa de Testes - SauceDemo

## Visão geral

| Módulo | Cenários | Passando | Pulados por bug conhecido |
| --- | --- | --- | --- |
| 01 Login | 11 | 11 | 0 |
| 02 Catálogo e Ordenação | 8 | 8 | 0 |
| 03 Detalhes do Produto | 6 | 6 | 0 |
| 04 Carrinho de Compras | 7 | 6 | 1 |
| 05 Checkout e Fluxo E2E | 11 | 11 | 0 |
| 06 Menu, Navegação e Rodapé | 7 | 7 | 0 |
| 07 Perfis Especiais | 6 | 1 | 5 |
| **Total** | **56** | **50** | **6** |

## Cenários detalhados

## Módulo 1 - Login

```gherkin
Funcionalidade: Login

Cenário: CT-LOG-01 - Login com credenciais válidas
  Dado que estou na tela de login
  Quando informo usuário e senha válidos e clico em Login
  Então sou redirecionado para a vitrine de produtos

Cenário: CT-LOG-02 - Login com usuário e senha em branco
  Dado que estou na tela de login
  Quando clico em Login sem preencher nenhum campo
  Então vejo a mensagem de erro de usuário obrigatório

Cenário: CT-LOG-03 - Login preenchendo apenas o usuário
  Dado que estou na tela de login
  Quando preencho apenas o usuário e clico em Login
  Então vejo a mensagem de erro de senha obrigatória

Cenário: CT-LOG-04 - Login preenchendo apenas a senha
  Dado que estou na tela de login
  Quando preencho apenas a senha e clico em Login
  Então vejo a mensagem de erro de usuário obrigatório

Cenário: CT-LOG-05 - Login com usuário inexistente
  Dado que estou na tela de login
  Quando informo um usuário que não existe e clico em Login
  Então vejo a mensagem de usuário ou senha inválidos

Cenário: CT-LOG-06 - Login com usuário válido e senha inválida
  Dado que estou na tela de login
  Quando informo usuário válido e senha errada e clico em Login
  Então vejo a mensagem de usuário ou senha inválidos

Cenário: CT-LOG-07 - Login com usuário bloqueado
  Dado que estou na tela de login
  Quando informo o usuário bloqueado e clico em Login
  Então vejo a mensagem de usuário bloqueado

Cenário: CT-LOG-08 - Fechar o alerta de erro
  Dado que tentei logar com dados inválidos e o erro está visível
  Quando clico no botão de fechar o alerta
  Então a mensagem de erro desaparece

Cenário: CT-LOG-09 - Logout pelo menu lateral
  Dado que estou logado na vitrine
  Quando abro o menu lateral e clico em Logout
  Então volto para a tela de login

Cenário: CT-LOG-10 - Campo senha mascara os caracteres
  Dado que estou na tela de login
  Quando digito no campo de senha
  Então os caracteres ficam mascarados

Cenário: CT-LOG-11 - Acessar o inventário diretamente sem login
  Dado que não estou logado
  Quando tento acessar a URL do inventário diretamente
  Então vejo o erro de acesso e não entro na vitrine
```

## Módulo 2 - Catálogo e Ordenação

```gherkin
Funcionalidade: Catálogo de produtos

Cenário: CT-CAT-01 - Exibição dos 6 produtos na vitrine
  Dado que estou logado na vitrine
  Quando a página carrega
  Então vejo 6 produtos exibidos

Cenário: CT-CAT-02 - Ordenação padrão por nome
  Dado que estou na vitrine
  Quando observo a ordem inicial dos produtos
  Então os nomes estão em ordem alfabética de A a Z

Cenário: CT-CAT-03 - Ordenação por nome de Z a A
  Dado que estou na vitrine
  Quando seleciono a ordenação de Z a A
  Então os nomes ficam em ordem alfabética inversa

Cenário: CT-CAT-04 - Ordenação por preço do menor para o maior
  Dado que estou na vitrine
  Quando seleciono a ordenação por menor preço
  Então os preços ficam do menor para o maior

Cenário: CT-CAT-05 - Ordenação por preço do maior para o menor
  Dado que estou na vitrine
  Quando seleciono a ordenação por maior preço
  Então os preços ficam do maior para o menor

Cenário: CT-CAT-06 - Adicionar 1 produto ao carrinho pela vitrine
  Dado que estou na vitrine
  Quando adiciono um produto ao carrinho
  Então o contador do carrinho mostra 1

Cenário: CT-CAT-07 - Adicionar 2 produtos ao carrinho pela vitrine
  Dado que estou na vitrine
  Quando adiciono dois produtos ao carrinho
  Então o contador do carrinho mostra 2

Cenário: CT-CAT-08 - Remover produto pela vitrine
  Dado que adicionei um produto ao carrinho
  Quando clico em remover na vitrine
  Então o contador do carrinho desaparece
```

## Módulo 3 - Detalhes do Produto

```gherkin
Funcionalidade: Detalhes do produto

Cenário: CT-DET-01 - Abrir detalhes clicando no nome
  Dado que estou na vitrine
  Quando clico no nome do produto
  Então abro a página de detalhes daquele produto

Cenário: CT-DET-02 - Abrir detalhes clicando na imagem
  Dado que estou na vitrine
  Quando clico na imagem do produto
  Então abro a página de detalhes daquele produto

Cenário: CT-DET-03 - Consistência entre vitrine e detalhes
  Dado que capturei o nome do produto na vitrine
  E capturei a descrição e o preço
  Quando abro a página de detalhes
  Então o nome é o mesmo
  E a descrição e o preço também são os mesmos

Cenário: CT-DET-04 - Adicionar ao carrinho pelos detalhes
  Dado que estou na página de detalhes
  Quando clico em adicionar ao carrinho
  Então o contador do carrinho mostra 1

Cenário: CT-DET-05 - Remover do carrinho pelos detalhes
  Dado que adicionei o produto pelos detalhes
  Quando clico em remover
  Então o contador do carrinho desaparece

Cenário: CT-DET-06 - Voltar para a vitrine mantendo o carrinho
  Dado que adicionei um produto pelos detalhes
  Quando clico em voltar para os produtos
  Então volto para a vitrine e o contador continua mostrando 1
```

## Módulo 4 - Carrinho de Compras

```gherkin
Funcionalidade: Carrinho de compras

Cenário: CT-CAR-01 - Visualizar produto adicionado no carrinho
  Dado que adicionei um produto ao carrinho
  Quando abro a tela do carrinho
  Então vejo o produto adicionado

Cenário: CT-CAR-02 - Validar vários itens no carrinho
  Dado que adicionei dois produtos diferentes
  Quando abro a tela do carrinho
  Então vejo o título de cada item
  E vejo o preço e a quantidade de cada item

Cenário: CT-CAR-03 - Remover um item dentro do carrinho
  Dado que tenho itens no carrinho
  Quando removo um item na tela do carrinho
  Então o contador é atualizado

Cenário: CT-CAR-04 - Remover todos os itens do carrinho
  Dado que tenho itens no carrinho
  Quando removo todos os itens
  Então o carrinho fica vazio e o contador desaparece

Cenário: CT-CAR-05 - Continuar comprando mantendo os itens
  Dado que tenho um item no carrinho
  Quando clico em continuar comprando e adiciono outro item
  Então os dois itens ficam no carrinho

Cenário: CT-CAR-06 - Persistência do carrinho ao recarregar
  Dado que tenho um item no carrinho
  Quando recarrego a página
  Então o item continua no carrinho

Cenário: CT-CAR-07 - Avançar para o checkout com carrinho vazio
  Dado que o carrinho está vazio
  Quando clico em checkout
  Então o sistema deve bloquear o avanço e continuar no carrinho
  # Bug conhecido: hoje o sistema avança. Teste pulado com it.skip.
```

## Módulo 5 - Checkout e Fluxo E2E

```gherkin
Funcionalidade: Checkout

Cenário: CT-CHK-01 - Avançar com todos os campos em branco
  Dado que estou na etapa 1 do checkout
  Quando clico em continuar sem preencher nada
  Então vejo o erro de nome obrigatório e continuo na etapa 1

Cenário: CT-CHK-02 - Avançar preenchendo apenas o nome
  Dado que estou na etapa 1 do checkout
  Quando preencho apenas o nome e clico em continuar
  Então vejo o erro de sobrenome obrigatório

Cenário: CT-CHK-03 - Avançar sem o código postal
  Dado que estou na etapa 1 do checkout
  Quando preencho nome e sobrenome e clico em continuar
  Então vejo o erro de código postal obrigatório

Cenário: CT-CHK-04 - Fechar a mensagem de erro do checkout
  Dado que a mensagem de erro do checkout está visível
  Quando clico no botão de fechar
  Então a mensagem desaparece

Cenário: CT-CHK-05 - Cancelar na etapa 1 do checkout
  Dado que estou na etapa 1 do checkout
  Quando clico em cancelar
  Então volto para a tela do carrinho

Cenário: CT-CHK-06 - Fluxo completo de compra com 1 produto
  Dado que estou logado
  E capturei o preço do produto na vitrine
  Quando adiciono o produto ao carrinho
  E faço o checkout e finalizo a compra
  Então vejo a confirmação do pedido
  E o carrinho fica vazio

Cenário: CT-CHK-07 - Fluxo completo com vários produtos validando valores
  Dado que adicionei dois produtos ao carrinho
  Quando chego na etapa 2 do checkout
  Então o subtotal está correto
  E a taxa de 8% e o total também estão corretos

Cenário: CT-CHK-08 - Informações de pagamento e entrega
  Dado que estou na etapa 2 do checkout
  Quando observo o resumo do pedido
  Então vejo o cartão de pagamento e a forma de entrega

Cenário: CT-CHK-09 - Cancelar na etapa 2 do checkout
  Dado que estou na etapa 2 do checkout
  Quando clico em cancelar
  Então volto para a vitrine e o item continua no carrinho

Cenário: CT-CHK-10 - Tela final e botão de gerar PDF
  Dado que finalizei uma compra
  Quando chego na tela de confirmação
  Então vejo a mensagem de agradecimento e o botão de gerar PDF

Cenário: CT-CHK-11 - Voltar para a vitrine pelo botão Back Home
  Dado que finalizei uma compra
  Quando clico em voltar para os produtos
  Então volto para a vitrine e o carrinho está vazio
```

## Módulo 6 - Menu, Navegação e Rodapé

```gherkin
Funcionalidade: Menu lateral e rodapé

Cenário: CT-NAV-01 - Abrir e fechar o menu lateral
  Dado que estou logado na vitrine
  Quando abro o menu lateral
  Então vejo as opções do menu lateral
  Quando fecho o menu
  Então as opções do menu lateral deixam de ficar visíveis

Cenário: CT-NAV-02 - Navegar do carrinho e do checkout para a vitrine
  Dado que estou no carrinho ou no checkout
  Quando abro o menu e clico em todos os itens
  Então volto para a vitrine mantendo o carrinho

Cenário: CT-NAV-03 - Link About do menu lateral
  Dado que estou logado
  Quando abro o menu e clico em About
  Então sou levado para o site da Sauce Labs

Cenário: CT-NAV-04 - Reset App State com itens no carrinho
  Dado que tenho item no carrinho
  Quando abro o menu e clico em Reset App State
  Então o carrinho é limpo e o contador desaparece

Cenário: CT-NAV-05 - Submenu do catálogo dinâmico
  Dado que estou logado
  Quando abro o menu
  E expando o catálogo dinâmico
  Então consigo acessar Lazy Load
  E consigo acessar Spinner e Slider

Cenário: CT-NAV-06 - Links sociais no rodapé
  Dado que estou na vitrine
  Quando observo o rodapé
  Então vejo o link do X com o endereço correto
  E vejo os links de Facebook e LinkedIn com os endereços corretos

Cenário: CT-NAV-07 - Texto de copyright no rodapé
  Dado que estou na vitrine
  Quando observo o rodapé
  Então vejo o texto de direitos autorais da Sauce Labs
```

## Módulo 7 - Perfis Especiais

```gherkin
Funcionalidade: Perfis especiais de usuário

Cenário: CT-ESP-01 - Imagens dos produtos com problem\_user
  Dado que estou logado como problem\_user
  Quando observo as imagens dos produtos
  Então cada produto deve ter sua própria imagem
  # Bug conhecido: todas as imagens são iguais. Teste pulado com it.skip.

Cenário: CT-ESP-02 - Ordenação com problem\_user
  Dado que estou logado como problem\_user
  Quando seleciono a ordenação de Z a A
  Então a ordem dos produtos deve inverter
  # Bug conhecido: a ordem não muda. Teste pulado com it.skip.

Cenário: CT-ESP-03 - Checkout com problem\_user
  Dado que estou logado como problem\_user e cheguei ao checkout
  Quando preencho o sobrenome
  Então o campo deve aceitar o valor e avançar para a etapa 2
  # Bug conhecido: o campo Last Name não aceita o valor. Teste pulado com it.skip.

Cenário: CT-ESP-04 - Fluxo completo com performance\_glitch\_user
  Dado que estou logado como performance\_glitch\_user
  Quando faço o fluxo completo de compra
  Então a compra é finalizada, mesmo com a lentidão do perfil

Cenário: CT-ESP-05 - Remover item com error\_user
  Dado que estou logado como error\_user e adicionei um produto
  Quando clico em remover
  Então o item deve sair do carrinho e o contador deve sumir
  # Bug conhecido: o app dispara Failed to remove item from cart. Teste pulado com it.skip.

Cenário: CT-ESP-06 - Layout com visual\_user
  Dado que estou logado como visual\_user
  Quando observo a vitrine
  Então o layout deve estar alinhado, com preços e botões no lugar
  # Bug conhecido: layout quebrado e preços aleatórios. Teste pulado com it.skip.
  # Regressão visual pede ferramenta de screenshot. Evidência em print no README.
```
