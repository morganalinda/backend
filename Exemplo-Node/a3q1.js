import PromptSync from "prompt-sync"

const prompt = PromptSync()

let animais = ['Leão', 'Avestruz', 'Raposa', 'Pinguim', 'Crocodilo']
console.log('Lista de Animais: ', animais)
let qtade = Number(prompt('Quer inserir quantos animais? '))

for(let i = 0; i<qtade; i++){
    animais.push(prompt('Digite o nome do animal: '))
}
console.log('Total de Animais cadastrados: ', animais.length)
console.log('Lista de Animais: ', animais)
let opcao = Number(prompt("Deseja remover um animal: 1-Remover primeiro animal, 2-Remover Ultimo animal, 3-Buscar: "))
switch (opcao) {
    case 1:
        animais.shift()
        console.log("Animais atualizado: ", animais)
        break
    case 2:
        animais.pop() 
        console.log("Animais Atualizado: ", animais)
        break
     case 3:
        let busca = prompt("O que voce procura: ")
        if(animais.includes(busca)){
            console.log("Animal Encontrado!")
        }else{
            console.log("Animal não Encontrado!")
        }
        break
    default:
        console.log("Opção inválida! Nenhum animal foi removido.")
        break
}
let pesquisa = prompt("Digite o nome do animal que deseja buscar: ")

if (animais.includes(pesquisa.toLowerCase())) {
    console.log("O animal está cadastrado!")
} else {
    console.log("O animal não está cadastrado!")
}