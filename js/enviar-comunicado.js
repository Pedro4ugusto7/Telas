const formComunicado = document.getElementById("formComunicado");
const btnRascunho = document.getElementById("btnRascunho");

formComunicado.addEventListener("submit", async(event) => {
    event.preventDefault();

    const dados = Object.fromEntries(new FormData(formComunicado));

    dados.perfilOrigem = formComunicado.dataset.perfil;
    dados.status = "enviado";

    try {
        /*
          Futuramente:

          await fetch("http://localhost:3000/comunicados", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
          });
        */

        console.log("Comunicado pronto para backend:", dados);
        alert("Comunicado pronto para envio ao backend.");

        formComunicado.reset();

    } catch (erro) {
        console.error("Erro ao enviar comunicado:", erro);
        alert("Erro ao enviar comunicado.");
    }
});

btnRascunho.addEventListener("click", async() => {
    const dados = Object.fromEntries(new FormData(formComunicado));

    dados.perfilOrigem = formComunicado.dataset.perfil;
    dados.status = "rascunho";

    /*
      Futuramente enviar como rascunho no backend.
    */

    console.log("Rascunho pronto para backend:", dados);
    alert("Rascunho pronto para envio ao backend.");
});