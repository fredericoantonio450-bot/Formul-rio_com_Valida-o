const form = document.querySelector("#meuFormulario");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // É justamente para evitar que o formulário seja enviado automaticamente

  // Validação do nome
  function validarNome() {
    
    let nomeUsuario = nome.value.trim();

    if(nomeUsuario === string){
      console.log("<p style='color: green;'>nome válido.</p>")
    }
    else if(nomeUsuario.length < 3){
      console.log("<p style='color: red;'>nome inválido.</p>")
    }
    else if(nomeUsuario.length > 50){
      console.log("<p style='color: red;'>nome inválido.</p>")
    }
    else if(!/^[A-Za-zÀ-ÿ\s]+$/.test(nomeUsuario)){
      console.log("<p style='color: red;'>nome inválido.</p>")
    }

  }




});