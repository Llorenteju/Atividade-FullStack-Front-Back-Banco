console.log("APP.js funcionando")

//para não digitar o caminho inteiro toda vez, aqui dá o nome a ele de API
const API = "http://localhost:3000/alunos";

async function carregarAlunos() {
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = `<td></td colpsan="9" >Carregando...<td></td>`
    try {
        const resposta = await fetch(API);
        const alunos = await resposta.json();
        console.log(alunos)

        setTimeout(() => {
            tbody.innerHTML = ""

            tbody.innerHTML = alunos.map(aluno =>
                ` <tr>
                <td>${aluno.id}</td>
                <td>${aluno.nome}</td>
                <td>${aluno.cpf}</td>
                <td>${aluno.cep}</td>
                <td>${aluno.uf}</td>
                <td>${aluno.rua}</td>
                <td>${aluno.numero}</td>
                <td>${aluno.complemento}</td>
                <td></td>
            </tr>`
            ).join("")
        }, 5000)

    } catch (error) {
        console.error(error);
    }
}
carregarAlunos()