# SauceDemo - Testes Automatizados com Cypress

Projeto de automação de testes E2E da aplicação SauceDemo, feito com Cypress e TypeScript como projeto de portfólio de QA.

## Sobre este projeto

Venho da área de testes manuais e este é meu primeiro projeto de automação com Cypress. Também foi meu primeiro contato prático com JavaScript e TypeScript.

Desenvolvi os testes manualmente, módulo por módulo, para entender como o Cypress se comporta na prática, como selecionar elementos, esperar a página carregar, validar estados da tela e lidar com valores capturados em uma página para conferir em outra.

Durante o estudo, usei um agente de IA como apoio para tirar dúvidas sobre comandos, seletores e conceitos, revisar testes e organizar a documentação. O objetivo não foi gerar um projeto pronto, e sim aprender escrevendo, executando, errando e corrigindo cada cenário.

## Resultado da suíte

56 testes no total, 50 passando, 6 pulados e 0 falhando.

Os testes pulados são bugs reais encontrados na aplicação, documentados com `it.skip` e comentário detalhado no código. A suíte fica verde e cada bug continua registrado até ser corrigido.

## Vídeo de apresentação

Assista à apresentação do projeto no YouTube: [clique aqui para assistir](https://youtu.be/hv7Nq5uy-wY)

## Módulos cobertos

- 01 Login: login válido, campos em branco, usuário inexistente, senha inválida, usuário bloqueado, logout e acesso direto ao inventário
- 02 Catálogo e Ordenação: exibição dos produtos, ordenação por nome e por preço, adicionar e remover pela vitrine
- 03 Detalhes do Produto: abertura por nome e imagem, consistência de nome, descrição e preço entre vitrine e detalhes
- 04 Carrinho de Compras: itens, preços, quantidades, remoção, persistência após recarregar a página
- 05 Checkout e Fluxo E2E: validações de formulário, fluxo completo com 1 e com vários produtos, subtotal, taxa de 8% e total
- 06 Menu, Navegação e Rodapé: menu lateral, Reset App State, catálogo dinâmico, links sociais e copyright
- 07 Perfis Especiais: problem_user, performance_glitch_user, error_user e visual_user

## O que aprendi neste projeto

- Selecionar elementos com `data-test`
- Organizar massa de dados com fixture
- Criar comandos customizados para login e checkout
- Validar URL, texto, valor de campo e contador do carrinho
- Capturar valores na vitrine e conferir no carrinho e no checkout
- Calcular subtotal, taxa e total no fluxo de compra
- Documentar bugs conhecidos com `it.skip`, sem esconder o problema e sem deixar a suíte vermelha
- Escrever os cenários em Gherkin no mapa de testes

## Bugs encontrados

- Carrinho vazio avança para o checkout em vez de bloquear
- problem_user: todas as imagens dos produtos são iguais
- problem_user: ordenação Z-A não muda a ordem dos produtos
- problem_user: campo Last Name do checkout não aceita o valor digitado
- error_user: remover item dispara a exceção Failed to remove item from cart
- visual_user: layout quebrado, preços aleatórios, botão vazando do card e filtro cortado

### Evidência do bug visual

Com o usuário `visual_user`, a vitrine apresenta preços alterados, imagem trocada, filtro cortado e botão vazando do card.

![Vitrine com layout quebrado no usuário visual_user](docs/images/visual-user.png)

## Tecnologias

- Cypress
- TypeScript
- Node.js

## Como rodar

Pré-requisito: Node.js instalado.

Instale as dependências:

```bash
npm install
```

Para abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

Para rodar a suíte inteira no terminal:

```bash
npm test
```

Resultado esperado: 50 testes passando, 6 pulados por bugs conhecidos e 0 falhando.

## Estrutura do projeto

- `cypress/e2e`: testes separados por módulo
- `cypress/fixtures`: massa de dados dos usuários e do checkout
- `cypress/support`: comandos customizados de login e checkout
- `docs`: mapa de testes e imagens do projeto

## Mapa de testes

O mapa reúne os 56 cenários do projeto, escritos em Gherkin e organizados por módulo, com a cobertura e os bugs conhecidos de cada área.

[Mapa de testes](docs/mapa-de-testes.md)

## Autor e contato

Miguel Leal - QA

Feedback ou dúvida sobre o projeto? Entre em contato comigo:

- Email: [miguellealqa@gmail.com](mailto:miguellealqa@gmail.com)
- WhatsApp: [(12) 98224-3361](https://wa.me/5512982243361)
- LinkedIn: [Miguel Leal](https://www.linkedin.com/in/miguel-lealqa/)