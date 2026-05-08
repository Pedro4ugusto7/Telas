lucide.createIcons();

/*
  Depois, quando tiver backend, você pode carregar assim:

  async function carregarDashboardProfessor() {
    const resposta = await fetch("http://localhost:3000/professor/dashboard");
    const dados = await resposta.json();

    document.getElementById("nomeProfessor").textContent = dados.nomeProfessor;
    document.getElementById("dataAtual").textContent = dados.dataAtual;
    document.getElementById("totalAlunos").textContent = dados.totalAlunos + " Alunos";
    document.getElementById("totalPresentes").textContent = dados.totalPresentes + " Presentes";
  }
*/

document.getElementById("freqSeg").style.height = "0%";
document.getElementById("freqTer").style.height = "0%";
document.getElementById("freqQua").style.height = "0%";
document.getElementById("freqQui").style.height = "0%";
document.getElementById("freqSex").style.height = "0%";