const form = document.querySelector("#meuFormulario");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // É justamente para evitar que o formulário seja enviado automaticamente

  // Validação dos campos
  