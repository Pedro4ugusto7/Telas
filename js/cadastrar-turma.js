const formTurma = document.getElementById("formTurma");

formTurma.addEventListener("submit", async(event) => {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(formTurma));

    try {
        /*
          Futuramente, conectar com backend:

          await fetch("http://localhost:3000/turmas", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
          });
        */

        console.log("Dados da turma:", dados);
        alert("Turma pronta para envio ao backend.");

        window.location.href = "turmas.html";

    } catch (erro) {
        console.error("Erro ao cadastrar turma:", erro);
        alert("Erro ao cadastrar turma.");
    }
});