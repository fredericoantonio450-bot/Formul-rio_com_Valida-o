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
      return false
    } 
    else if(!isNaN(nomeUsuario)){ // SE O USUARIO COLOCOU NÚMERO PURO, ELE NÃO PASSA, VAI SER BLOQUEADO
      
      mensagemDeErro.textContent = "O nome não pode conter apenas números";
      return false
      
    } else if(/\d/.test(nomeUsuario)){ // O USUARIO COLOCOU O NOME COM NÚMEROS EX: FREDERICO122, ELE É BLOQUEADO
        
        mensagemDeErro.textContent = "O nome não pode conter números.";
        return false
    }
    else if(nomeUsuario.length < 3){
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com pelo menos 3 caracteres.";
      return false
    }
    else if(nomeUsuario.length > 50){
      
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com no máximo 50 caracteres.";
      return false
    
    }
    else if(!/^[A-Za-zÀ-ÿ\s]+$/.test(nomeUsuario)){
      
      mensagemDeErro.textContent = "Nome inválido. Por favor, insira um nome com letras e espaços apenas.";
      return false
    } else {
      
      mensagemDeSucesso.textContent = "Nome válido";
      return false
    }
  }
 
  validarNome(); 

  // Validar CPF 

  function validarCPF(){

    let cpfUsuario = cpf.value.replace(/\D/g, '').slice(0, 12); // Utilização do replace para descarecterização do interna do caracteres
    let cpfRegex = /^(\d)\1{10}$/; // Método para Barra a sequência de cpf com 11 números iguais ex: 111.111.111-11
    

    if(cpfUsuario === "" || cpfUsuario.length < 11 ||cpfRegex.test(cpfUsuario)){
      
      mensagemDeErro.textContent = "CPF digitado incorretamente, Por favor digite novemente o CPF corretamente";
      return false

    }
    else {
      return true;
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

  let numeroUsuario = telefone.value.replace(/\D/g, '').slice(0 , 12);
  let numeroUsuarioRegex = /^(?!.*(\d)\1{7,})\(?[1-9]{2}\)?\s?(?:9\d{4}|\d{4})-?\d{4}$/;

  if(numeroUsuario === "" || numeroUsuario.length !== 11 || numeroUsuarioRegex.test(numeroUsuario) ){

   
    mensagemDeErro.textContent = "Telfone digitado incorretamente";
    return false

  } else {
    return true;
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
        return false;
    
  } else {
    mensagemDeErro.textContent = "Por favor, insira um endereço de e-mail válido.";
    return false;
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
      
      mensagemDeErro.textContent = "A data de nascimento não pode ser no futuro."
      return false;
     

    } else {
      enviarFormulario = true;
    }

}
validarData();


});

