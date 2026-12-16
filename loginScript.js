
// Credenciais demonstrativas
const usuario = {
    email: "maria123@gmail.com",
    senha: "1234"
};
const formCadastro = document.getElementById("formCadastro");

formCadastro.addEventListener("submit", (event)=>{
    alert("Usuario cadastrado com Sucesso (placebo)")
    window.location.href = "perfil.hmtl"

})git add
// Captura os elementos Login
const formLogin = document.getElementById("formLogin");
const emailInput = document.getElementById("loginEmail");
const senhaInput = document.getElementById("loginSenha");


// Evento de envio do formulário
formLogin.addEventListener("submit", (event) => {

    // Impede o recarregamento da página
    event.preventDefault();

    // Recebe os valores digitados
    const email = emailInput.value.trim();
    const senha = senhaInput.value;

    // Verifica as credenciais
    if (email === usuario.email && senha === usuario.senha) {
        alert("Usuário autenticado com sucesso!");
        window.location.href = "perfil.html";
    } else {
        alert("Falha na autenticação. Verifique seu email e senha.");
    }
});
