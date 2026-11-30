const form = document.querySelector("#meuFormulario");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");
const data = document.querySelector("#dataNascimento");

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

  // Validar CPF 

  function validarCPF(){

    let cpfUsuario = cpf.value.replace(/\D/g, '').slice(0, 11); // Utilização do replace para descarecterização do interna do caracteres
    let cpfRegex = /^(\d)\1{10}$/; // Método para Barra a sequência de cpf com 11 números iguais ex: 111.111.111-11
    

    if(cpfUsuario == "" || cpfUsuario.length !== 11 ||cpfRegex.test(cpfUsuario)){

      event.preventDefault();
      mensagemDeErro.textContent = "CPF digitado incorretamente, Por favor digite novemente o CPF corretamente";
    }
    else {
      enviarFormulario = true;
    }
   
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpfUsuario.charAt(i)) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpfUsuario.charAt(9))) {
        return false;
    }

    // 4. Cálculo do segundo dígito verificador (11º número)
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpfUsuario.charAt(i)) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpfUsuario.charAt(10))) {
        return false;
    }

    // Se passou por todas as barreiras, o CPF é válido
    return true;
  }

  validarCPF();

// Validação do número do celular 

function validarTelefone() {

  let numeroUsuario = telefone.replace(/\D/g, '').slice(0 , 11);

  if(numeroUsuario == "" || numeroUsuario !== 11 || numeroUsuario !== isNaN(numeroUsuario)){

    enviarFormulario = false;
    mensagemDeErro.textContent = "Telfone digitado incorretamente";

  }
  else {
    enviarFormulario = true;
  }
}

validarTelefone();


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
 
}
  validarEmail();

  // Validar Data 

  function validarData() {

    let dataUsuario = data.value;

    const dataRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/; // Verificando o formato da data

    if(!dataRegex.test(dataUsuario)) {
      enviarFormulario = false;
      mensagemDeErro.textContent = "A data de nascimento não pode ser no futuro."
    } else {
      enviarFormulario = true;
    }

}
validarData();


});

