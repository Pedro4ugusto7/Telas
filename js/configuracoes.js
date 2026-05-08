const formConfiguracoes = document.getElementById("formConfiguracoes");

formConfiguracoes.addEventListener("submit", async(event) => {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(formConfiguracoes));
    dados.perfil = formConfiguracoes.dataset.perfil;

    if (dados.novaSenha && dados.novaSenha !== dados.confirmarSenha) {
        alert("As senhas não coincidem.");
        return;
    }

    try {
        /*
          Futuramente:

          await fetch("http://localhost:3000/configuracoes/perfil", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
          });
        */

        console.log("Dados prontos para backend:", dados);
        alert("Alterações prontas para envio ao backend.");

    } catch (erro) {
        console.error("Erro ao salvar configurações:", erro);
        alert("Erro ao salvar alterações.");
    }
});