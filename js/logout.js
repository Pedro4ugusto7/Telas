lucide.createIcons();

const btnSair = document.getElementById("btnSair");
const btnCancelar = document.getElementById("btnCancelar");

// Simula logout
btnSair.addEventListener("click", () => {
    alert("Sessão encerrada!");

    // volta para login
    window.location.href = "../../index.html";
});

// volta para página anterior
btnCancelar.addEventListener("click", () => {
    window.history.back();
});