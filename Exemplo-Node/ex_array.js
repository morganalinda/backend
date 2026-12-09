import PromptSync from "prompt-sync"

const prompt = PromptSync()

let nome = prompt('Digite seu nome: ')

console.log("Nome: ", nome)

// turma

let turma = []
for(let i = 0; i<9; i++){
    turma[i] = prompt('Digite seu nome: ')
} 

console.log("Turma: ", turma)
turma[1] = 'Z'
console.log("Turma: ", turma)
turma.push('X') // push adiciona valor no final do array
turma.unshift('M') // unshift adiciona valor no inicio do ar
console.log("Turma: ", turma)
console.log('Quantidade de elementos no Array: ',
    turma.length)
turma.pop() // retira o valor do final do array
turma.shift() // retira o valor do inicio do array
console.log("Turma: ", turma.toString()) // converte os valores do array em texto
console.log("Laura: ", turma.includes('Laura')) // verificar se o valor passado esta dentro do array
console.log("A: ", turma.includes('a'))
console.log("Gisele ", turma.indexOf('g')) /* indexOf retorna a posição do elemento passado quando encontra
ou -1 quando não encontra */
console.log("Turma ao contrário: ", turma.reverse())
// inverte a ordem do array de trás pra frente
let texto = 'Programação é bom demais!'
console.log('Array novo: ', texto.split(' '))


