const input = document.getElementById("inputTarefa") as HTMLInputElement;
const button = document.getElementById("btnAdicionar") as HTMLButtonElement;
const lista = document.getElementById("listaTarefas") as HTMLUListElement;
const inputError = document.getElementById("erroInput") as HTMLElement;

interface Tarefa {
    id: number
    titulo: string
    concluido: boolean
}

let listaTarefas: Tarefa[] = []

let id = 0;

function renderizarTarefas(): void {
    lista.innerHTML = "";

    listaTarefas.map((tarefa, index) => {
        const li = document.createElement("li")
        li.textContent = tarefa.titulo

        if (tarefa.concluido === true) {
            li.classList.add('concluida')
        }

        li.addEventListener('click', () => {
            tarefa.concluido = !tarefa.concluido
            renderizarTarefas()
        })

        lista.appendChild(li)
    })
}

function adicionarTarefa(): void {
    inputError.textContent = ""
    const texto = input.value.trim()

    if (texto.length === 0) {
        inputError.textContent = 'Campo obrigatório.'
        return;
    }

    if (texto.length < 3) {
        inputError.textContent = 'A tarefa deve ter no mínimo 3 caracteres.'
        return;
    }

    const novaTarefa: Tarefa = {
        id: id,
        titulo: texto,
        concluido: false
    }
    id++;
    listaTarefas.push(novaTarefa)
    input.value = ""
    input.focus()

    renderizarTarefas()
}

button.addEventListener('click', adicionarTarefa)

// const alunos = ['Hugo', 'Renan', 'Daniel']

// const novosAlunos = alunos.filter(aluno => aluno !== 'Hugo')

// console.log('novosAlunos', novosAlunos)
// console.log('alunos', alunos)

// const teste = new Map()