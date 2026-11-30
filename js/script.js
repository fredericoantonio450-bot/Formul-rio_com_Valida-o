const form = document.querySelector("#meuFormulario");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");

form.addEventListener('submit',  (event) => {

  let mensagemDeErro = document.querySelector("#mensagemDeErro");
  let mensagemDeSucesso  = document.querySelector("#mensagemDeSucesso");
  let enviarFormulario = true;

  // Validação do nome
  function validarNome() {
    
    let nomeUsuario = nome.value.trim();


    if(nomeUsuario === "" || nomeUsuario === null  || nomeUsuario === undefined || nomeUsuario.length === 0){
     mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome válido.";
     enviarFormulario = false;
    } 
    else if(!isNaN(nomeUsuario)){
      mensagemDeErro.textContent = "O campo não pode conter números";
    }
    else if(nomeUsuario.length < 3){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com pelo menos 3 caracteres.";
      enviarFormulario = false;
    }
    else if(nomeUsuario.length > 50){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com no máximo 50 caracteres.";
      enviarFormulario = false;
    }
    else if(!/^[A-Za-zÀ-ÿ\s]+$/.test(nomeUsuario)){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com letras e espaços apenas.";
      enviarFormulario = false;
    }

    if (!enviarFormulario){

      event.preventDefault();

    }
  }
 
  validarNome(); 
// Validação do número do celular 

function validarTelefone() {

  let numeroCelular = telefone.value.trim();

  validarTelefone();
}

// Validação do EMAIL

function validarEmail() {

  let emailUsuario= email.value.trim();

  // Padrão de Email é TEXTO.NUMBER.@.TEXTO[gmail].".COM"
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Validação de Email.


  if(emailRegex.test(emailUsuario)){
        mensagemDeSucesso.textContent = "O email é válido";
        enviarFormulario;
    
  } else {
    mensagemDeErro.textContent = "Por favor, insira um endereço de e-mail válido.";
    enviarFormulario = false;
  } 
  
  if(!emailRegex.test(emailUsuario)){
    event.preventDefault();
  } else {
    mensagemDeSucesso.textContent = "O email é valido";
  }
 
  validarEmail();
}

});
