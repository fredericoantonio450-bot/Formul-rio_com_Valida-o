
const form = document.querySelector("#meuFormulario");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const email = document.querySelector("#email");
const cpf = document.querySelector("#cpf");
const data = document.querySelector("#dataNascimento");

// Mensagens de erro
const erroNome = document.querySelector("#erroNome");
const erroData = document.querySelector("#erroData");
const erroCPF = document.querySelector("#erroCPF");
const erroEmail = document.querySelector("#erroEmail");
const erroTelefone = document.querySelector("#erroTelefone");


form.addEventListener('submit', (event) => {

  // Validação do nome
  function validarNome() {

    let nomeUsuario = nome.value.trim();

    if (nomeUsuario === "") {
      erroNome.classList.add("mensagem-erro");
      erroNome.textContent = "Nome inválido. Por favor, insira um nome válido.";
      return false;
    }
    else if (/\d/.test(nomeUsuario)) {
      erroNome.classList.add("mensagem-erro");
      erroNome.textContent = "O nome não pode conter números.";
      return false;
    }
    else if (nomeUsuario.length < 3) {
      erroNome.classList.add("mensagem-erro");
      erroNome.textContent = "Nome inválido. Insira pelo menos 3 caracteres.";
      return false;
    }
    else if (nomeUsuario.length > 50) {
      erroNome.classList.add("mensagem-erro");
      erroNome.textContent = "Nome inválido. Insira no máximo 50 caracteres.";
      return false;
    }
    else if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nomeUsuario)) {
      erroNome.classList.add("mensagem-erro");
      erroNome.textContent = "Nome inválido. Utilize apenas letras e espaços.";
      return false;
    } else {
      erroNome.classList.remove("mensagem-erro");
      erroNome.classList.add("mensagem-sucesso");
      erroNome.textContent = "Nome válido.";
      return true;
    }
  }


  // Validar CPF
  function validarCPF() {

    let cpfUsuario = cpf.value.replace(/\D/g, '');
    let cpfRegex = /^(\d)\1{10}$/;

    if (cpfUsuario === "" || cpfUsuario.length !== 11 || cpfRegex.test(cpfUsuario)) {

      erroCPF.classList.add("mensagem-erro");
      erroCPF.textContent = "CPF digitado incorretamente. Digite novamente.";
      return false;

    } else {

      let soma = 0;

      for (let i = 0; i < 9; i++) {
        soma += parseInt(cpfUsuario.charAt(i)) * (10 - i);
      }

      let resto = (soma * 10) % 11;

      if (resto === 10) resto = 0;

      if (resto !== parseInt(cpfUsuario.charAt(9))) {
        erroCPF.classList.add("mensagem-erro");
        erroCPF.textContent = "CPF inválido. Verifique o primeiro dígito.";
        return false;
      }

      soma = 0;

      for (let i = 0; i < 10; i++) {
        soma += parseInt(cpfUsuario.charAt(i)) * (11 - i);
      }

      resto = (soma * 10) % 11;

      if (resto === 10) resto = 0;

      if (resto !== parseInt(cpfUsuario.charAt(10))) {
        erroCPF.classList.add("mensagem-erro");
        erroCPF.textContent = "CPF inválido. Verifique o segundo dígito.";
        return false;
      }

      erroCPF.classList.remove("mensagem-erro");
      erroCPF.classList.add("mensagem-sucesso");
      erroCPF.textContent = "CPF válido.";

      return true;
    }
  }


  // Validação do número do celular
  function validarTelefone() {

    let numeroUsuario = telefone.value.replace(/\D/g, '');

    // Número de celular brasileiro: DDD + 9 dígitos
    let numeroUsuarioRegex = /^[1-9]{2}9\d{8}$/;


    if (
      numeroUsuario === "" ||
      !numeroUsuarioRegex.test(numeroUsuario) ||
      /^(\d)\1{10}$/.test(numeroUsuario)
    ) {

      erroTelefone.classList.add("mensagem-erro");
      erroTelefone.textContent = "Telefone digitado incorretamente.";
      return false;

    } else {

      erroTelefone.classList.remove("mensagem-erro");
      erroTelefone.classList.add("mensagem-sucesso");
      erroTelefone.textContent = "Telefone válido.";

      return true;
    }
  }


  // Validação do EMAIL
  function validarEmail() {

    let emailUsuario = email.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(emailUsuario)) {

      erroEmail.classList.remove("mensagem-erro");
      erroEmail.classList.add("mensagem-sucesso");
      erroEmail.textContent = "O email é válido.";

      return true;

    } else {

      erroEmail.classList.add("mensagem-erro");
      erroEmail.textContent = "Por favor, insira um endereço de e-mail válido.";

      return false;
    }
  }


  // Validar Data
  function validarData() {

    let dataUsuario = data.value;

    // input type="date" utiliza o formato YYYY-MM-DD
    const dataRegex = /^(\d{4})-(\d{2})-(\d{2})$/;

    if (!dataRegex.test(dataUsuario)) {

      erroData.classList.add("mensagem-erro");
      erroData.textContent = "Informe uma data de nascimento válida.";
      return false;
    }

    const dataNascimento = new Date(dataUsuario + "T00:00:00");
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    if (
      dataNascimento.getFullYear() !== Number(dataUsuario.substring(0, 4)) ||
      dataNascimento.getMonth() !== Number(dataUsuario.substring(5, 7)) - 1 ||
      dataNascimento.getDate() !== Number(dataUsuario.substring(8, 10)) ||
      dataNascimento > hoje
    ) {

      erroData.classList.add("mensagem-erro");
      erroData.textContent = "Informe uma data válida que não esteja no futuro.";
      return false;
    }

    erroData.classList.remove("mensagem-erro");
    erroData.classList.add("mensagem-sucesso");
    erroData.textContent = "Data válida.";

    return true;
  }


  // Executando as validações
  const resultados = [
    validarNome(),
    validarCPF(),
    validarTelefone(),
    validarEmail(),
    validarData()
  ];

  // Verificando se todas as validações retornaram true
  const formularioValido = resultados.every(
    resultado => resultado === true
  );

  console.log("Resultados:", resultados);
  console.log("Formulário válido:", formularioValido);

  // Impedindo o envio caso exista algum campo inválido
  if (!formularioValido) {
    event.preventDefault();
  }

});
