lucide.createIcons();

const formLogin = document.getElementById("formLogin");
const inputSenha = document.getElementById("senha");
const mostrarSenha = document.getElementById("mostrarSenha");

mostrarSenha.addEventListener("click", function() {
    if (inputSenha.type === "password") {
        inputSenha.type = "text";
    } else {
        inputSenha.type = "password";
    }
});

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (email === "" || senha === "") {
        alert("Preencha todos os campos.");
        return;
    }

    /*
      Depois vamos trocar essa parte pela lógica real dos usuários:
      gestor, professor e responsável.
    */

    window.location.href = "pages/gestor/dashboard.html";
});