## Checkout E-commerce

 ## 1. Descrição do Projeto

O projeto Checkout E-commerce tem como objetivo desenvolver um sistema de finalização de compras de uma loja virtual. Ele permite calcular o valor dos produtos, contar a quantidade de itens no carrinho, aplicar cupons de desconto e obter o valor final da compra.

 ## 2. Integrantes
- Valeria Figueroa
- Enderson Medina
- Camila Diaz

## 3. Funcionalidades

O sistema possui as seguintes funcionalidades:

- Cálculo do subtotal: calcula o valor total dos produtos no carrinho.
- Contagem de itens: informa a quantidade total de produtos.
- Aplicação de cupons: permite utilizar diferentes códigos de desconto.
- Finalização da compra: calcula o subtotal, o desconto e o valor final.
- Testes: verifica o funcionamento dos cálculos e dos cupons.

### Cupons disponíveis

- `DESC10`: oferece 10% de desconto.
- `DESC20`: oferece 20% de desconto em compras a partir de R$ 200.
- `FRETEGRATIS`: desconta R$ 15 do valor da compra.

## 4. Tecnologias Utilizadas

- **JavaScript:** linguagem utilizada para desenvolver as funcionalidades.
- **Node.js:** ambiente utilizado para executar o código JavaScript.
- **Git:** ferramenta utilizada para controlar as versões do projeto.
- **GitHub:** plataforma utilizada para armazenar o código e organizar o trabalho da equipe.

## 5. Estrutura do Projeto

```text
checkout-ecommerce/
│
├── .gitignore
├── README.md
└── checkout.js
```

- `.gitignore`: define os arquivos que não devem ser enviados ao repositório.
- `README.md`: apresenta a documentação do projeto.
- `checkout.js`: contém as funções de cálculo, cupons de desconto, finalização da compra e testes.

## 6. Como Executar o Projeto

1. Instale o Node.js no computador.
2. Acesse o repositório do projeto no GitHub.
3. Baixe ou clone os arquivos do projeto.
4. Abra o terminal na pasta do projeto.
5. Execute o seguinte comando:

```bash
node checkout.js
```

6. Os resultados dos testes serão exibidos no terminal.

## 7. Organização das Branches

A branch principal utilizada no projeto é:

- **main:** branch principal, onde fica armazenada a versão do projeto.

As alterações devem ser realizadas com controle de versão, evitando modificações desorganizadas diretamente no código principal.

## 8. Organização das Tarefas (Issues)

As tarefas foram organizadas utilizando as Issues do GitHub, permitindo dividir e acompanhar as atividades do projeto.

Foram criadas as seguintes Issues:

- Implementar contagem de itens do carrinho.
- Implementar novas regras de cupons.
- Complementar a finalização da compra.
- Implementar cenários de teste.

Essa organização facilita a distribuição das responsabilidades, o acompanhamento das atividades e a colaboração entre os integrantes.

## 9. Conclusão

A utilização do Git e do GitHub, juntamente com boas práticas de versionamento e colaboração, poderia ter evitado o incidente apresentado na situação-problema, pois permitiria acompanhar todas as alterações realizadas no código, identificar erros e recuperar versões anteriores quando necessário. Além disso, a utilização de branches, commits e Issues ajudaria a organizar as tarefas, evitar conflitos entre os integrantes e melhorar a comunicação da equipe durante o desenvolvimento do projeto.
