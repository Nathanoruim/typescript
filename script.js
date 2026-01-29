
var input = document.getElementById("inputTarefa");
var button = document.getElementById("btnAdicionar");
var lista = document.getElementById("listaTarefas");
var inputError = document.getElementById("erroInput");
var listaTarefas = [];
var id = 0;
function renderizarTarefas() {
    lista.innerHTML = "";
    listaTarefas.map(function (tarefa, index) {
        var li = document.createElement("li");
        li.textContent = tarefa.titulo;
        if (tarefa.concluido === true) {
            li.classList.add('concluida');
        }
        li.addEventListener('click', function () {
            tarefa.concluido = !tarefa.concluido;
            renderizarTarefas();
        });
        lista.appendChild(li);
    });
}
function adicionarTarefa() {
    inputError.textContent = "";
    var texto = input.value.trim();
    if (texto.length === 0) {
        inputError.textContent = 'Campo obrigatório.';
        return;
    }
    if (texto.length < 3) {
        inputError.textContent = 'A tarefa deve ter no mínimo 3 caracteres.';
        return;
    }
    var novaTarefa = {
        id: id,
        titulo: texto,
        concluido: false
    };
    id++;
    listaTarefas.push(novaTarefa);
    input.value = "";
    input.focus();
    renderizarTarefas();
}
button.addEventListener('click', adicionarTarefa);
// const alunos = ['Hugo', 'Renan', 'Daniel']
// const novosAlunos = alunos.filter(aluno => aluno !== 'Hugo')
// console.log('novosAlunos', novosAlunos)
// console.log('alunos', alunos)
// const teste = new Map()
