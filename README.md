**Teste Técnico QA - Automação de Fluxo E-commerce**

**Visão Geral:**

Este projeto apresenta a automação de um fluxo completo de e-commerce utilizando Cypress, simulando a jornada real de um usuário desde o cadastro até a tentativa de finalização da compra.

O objetivo é validar as principais funcionalidades da aplicação e garantir a estabilidade do fluxo crítico de compra.

**Escopo do Teste:**

O teste automatizado cobre o seguinte fluxo:

Cadastro de novo usuário
Logout
Login com usuário criado
Navegação até categoria de produtos (Women > Tops)
Seleção do primeiro produto da lista
Escolha de tamanho e cor
Adição do produto ao carrinho
Validação de item no carrinho
Acesso ao checkout
Continuação do fluxo de compra
Tentativa de finalização do pedido
Validação de mensagens relacionadas ao checkout

**Tecnologias Utilizadas:**

JavaScript
Node.js
Cypress

**Aplicação Testada:**

A automação foi realizada sobre o ambiente de demonstração:

https://magento2-demo.magebit.com

**Estrutura do Projeto:**

cypress/
 ┣ e2e/
 ┃ ┗ fluxo-ecommerce.cy.js
 ┣ support/
 ┃ ┗ commands.js (comando customizado de login)
cypress.config.js
package.json
README.md

**Pré-requisitos:**

Antes de executar o projeto, é necessário ter instalado:

Node.js (versão 14 ou superior)
npm ou yarn

**Instalação:**

Clone o repositório:

git clone https://github.com/seu-usuario/seu-repositorio.git

Acesse a pasta do projeto:

cd seu-repositorio

Instale as dependências:

npm install

**Execução dos Testes:**

Modo interativo (interface gráfica)

npx cypress open

Modo headless (execução em background)

npx cypress run

**Dados de Teste:**

Durante a execução, o teste cria automaticamente um usuário com:

Email dinâmico no formato: `priscila{timestamp}@example.com`
Senha fixa: `Senha@123`

Isso garante que cada execução utilize um usuário único.

**Cenário Automatizado:**

Fluxo Completo de Compra

1. Acesso à página de cadastro
2. Preenchimento dos dados do usuário
3. Criação da conta e validação de sucesso
4. Logout da aplicação
5. Login utilizando comando customizado (`cy.loginAsUser`)
6. Navegação até listagem de produtos femininos
7. Seleção do primeiro produto disponível
8. Escolha de opções (tamanho e cor)
9. Adição do produto ao carrinho
10. Validação da mensagem de sucesso ("You added...")
11. Validação do contador do carrinho
12. Acesso à página do carrinho
13. Tentativa de avançar para checkout
14. Tratamento de diferentes variações de botão:

"Proceed to Checkout"
 Botões com data-role
 Links alternativos de checkout

15. Validação de acesso ao checkout
16. Continuação do fluxo (Next / Continue)
17. Seleção opcional de método de pagamento (checkmo)
18. Tentativa de finalização do pedido
19. Validação final baseada no conteúdo da página:

 "Thank you for your purchase"
 "Order confirmation"
 "Checkout"
 "Payment"

**Estratégias de Automação Utilizadas:**

 Uso de dados dinâmicos para evitar conflitos de cadastro
 Validações com `cy.contains` e `should`
 Uso de `timeout` para maior estabilidade
 Lógica condicional com `cy.get('body').then()` para lidar com variações da interface
 Seletores genéricos para maior resiliência do teste

**Observações:**

 O fluxo de checkout pode variar dependendo do estado da aplicação (ex: presença ou ausência de botões).
 Nem todas as etapas de envio (shipping) são obrigatórias no ambiente de teste.
 O teste foi projetado para ser resiliente a mudanças na UI.

**Autora:
Priscila Santos**

