lucide.createIcons();

const formUsuario = document.getElementById("formUsuario");

formUsuario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(formUsuario));

    if (dados.senha !== dados.confirmarSenha) {
        alert("As senhas não coincidem.");
        return;
    }

    try {
        /*
          Preparado para backend:

          await fetch("http://localhost:3000/usuarios", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
          });
        */

        console.log("Dados para cadastrar:", dados);
        alert("Usuário pronto para ser cadastrado no backend.");

        window.location.href = "usuarios.html";

    } catch (erro) {
        console.error("Erro ao cadastrar usuário:", erro);
        alert("Erro ao cadastrar usuário.");
    }
});