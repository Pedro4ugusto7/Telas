const form = document.getElementById("formCrianca");

form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const dados = Object.fromEntries(new FormData(form));

    try {
        /*
          Conectar depois com backend:

          await fetch("http://localhost:3000/criancas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
          });
        */

        console.log("Dados da criança:", dados);
        alert("Matrícula pronta para envio ao backend.");

        window.location.href = "criancas.html";

    } catch (erro) {
        console.error(erro);
        alert("Erro ao cadastrar.");
    }
});