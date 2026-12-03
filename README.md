# 📝 Formulário com Validação – Programa Trilhas

Projeto desenvolvido em dupla com o objetivo de criar um formulário de inscrição para o Programa Trilhas, utilizando **HTML5, CSS3 e JavaScript**.

A aplicação apresenta uma interface intuitiva e organizada, permitindo que o usuário informe seus dados pessoais e receba mensagens de validação durante o preenchimento.

## 🚀 Tecnologias utilizadas

- **HTML5:** estruturação dos elementos e campos do formulário.
- **CSS3:** estilização, organização visual e layout da aplicação com Flexbox.
- **JavaScript:** implementação da lógica de programação, manipulação do DOM, eventos e validação dos dados.

## ✨ Funcionalidades

O formulário possui os seguintes campos e recursos:

- Nome completo;
- Data de nascimento;
- CPF;
- Sexo;
- E-mail;
- Telefone;
- Aceite dos termos e condições;
- Botões para cancelar e enviar a inscrição.

### Validações implementadas com JavaScript

| Campo | Validação |
|---|---|
| Nome | Verifica preenchimento, quantidade de caracteres e presença de números ou caracteres inválidos. |
| CPF | Verifica os 11 dígitos e calcula os dígitos verificadores. |
| Telefone | Verifica o formato de número de celular brasileiro, incluindo DDD. |
| E-mail | Verifica se o endereço possui um formato válido. |
| Data de nascimento | Verifica o formato da data e impede o preenchimento com datas futuras. |

O sistema também apresenta mensagens dinâmicas de erro e sucesso, orientando o usuário durante o preenchimento.

## 👥 Equipe e divisão de responsabilidades

O projeto foi desenvolvido em dupla, com divisão de atividades entre os integrantes:

| Integrante | Responsabilidade |
|---|---|
| **Frederico Antonio Barros de Oliveira** | Desenvolvimento da lógica em JavaScript, implementação das validações, manipulação do DOM e tratamento dos eventos do formulário. |
| **William Rodrigues Ferreira** | Estruturação HTML, estilização CSS e desenvolvimento da parte visual da aplicação. |

A integração entre as duas partes permitiu construir uma aplicação que combina organização visual e funcionalidades interativas.

## 📂 Estrutura do projeto

```text
Formulário_com_Validação/
│
├── assets/
│   ├── estudante.png
│   └── logo-trilhas.png
│
├── CSS/
│   └── style.css
│
├── js/
│   └── script.js
│
└── index.html
```

## 💻 Como executar o projeto

1. Faça o download ou clone este repositório.
2. Extraia os arquivos, caso tenha feito o download em ZIP.
3. Abra a pasta do projeto no Visual Studio Code.
4. Localize o arquivo `index.html`.
5. Abra o arquivo diretamente no navegador ou utilize a extensão **Live Server** para executar a aplicação localmente.

### Clonando o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto e abra o arquivo `index.html`.

## 🎯 Objetivo de aprendizagem

Este projeto foi desenvolvido com o propósito de colocar em prática os conhecimentos de desenvolvimento Front-End, especialmente:

- Estruturação de páginas com HTML5;
- Estilização e posicionamento de elementos com CSS3;
- Manipulação do DOM com JavaScript;
- Utilização de eventos e funções;
- Aplicação de expressões regulares;
- Desenvolvimento de regras de validação;
- Organização e integração de código em equipe;
- Utilização do Git e GitHub para versionamento.

## 📌 Considerações finais

O desenvolvimento deste projeto proporcionou uma experiência prática de integração entre HTML, CSS e JavaScript, permitindo compreender melhor como essas tecnologias trabalham em conjunto na construção de aplicações web.

Além do aprendizado técnico, a experiência de trabalhar em dupla contribuiu para o desenvolvimento da colaboração, divisão de responsabilidades e integração de diferentes conhecimentos para alcançar um objetivo comum.

---

**Desenvolvido por:** Frederico Antonio Barros de Oliveira e William Rodrigues Ferreira.

**Projeto acadêmico – Programa Trilhas.**
