const form = document.querySelector("form");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");

form.addEventListener("submit",  (event) => {

  event.preventDefault(); // É justamente para evitar que o formulário seja enviado automaticamente

  let mensagemDeErro = document.querySelector("#mensagemDeErro");
  // Validação do nome
  function validarNome() {
    
    let nomeUsuario = nome.value.trim();

    if(nomeUsuario === "" || nomeUsuario === null  || nomeUsuario === undefined || nomeUsuario.length === 0 || nomeUsuario === Number){
     mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome válido.";
    }
    else if(nomeUsuario.length < 3){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com pelo menos 3 caracteres.";
    }
    else if(nomeUsuario.length > 50){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com no máximo 50 caracteres.";
    }
    else if(!/^[A-Za-zÀ-ÿ\s]+$/.test(nomeUsuario)){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com letras e espaços apenas.";
    }

  }

// Validação do número do celular 

function validarTelefone() {

  let numeroCelular = telefone.value.trim();

}

});

console.log("O código JavaScript foi carregado com sucesso!");