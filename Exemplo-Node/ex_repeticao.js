import PromptSync from "prompt-sync"

const prompt = PromptSync()

let num = Number(prompt('Digite um numero para a tabuada: '))
let op = prompt('Digite a operação: + soma, - subtração, * multiplicação, / divisão')
for(let i = 1; i<=10; i++ ){
    switch(op){
        case '+':
            console.log(num, op, i, '=', num + i)
        break

        case '-':
            console.log(num, op, i, '=', num - i )
        break

        case '*':
            console.log(num, op, i, '=', num * i)
        break

        case '/':
            console.log(num, op, i, '=', num / i)

        default:
            console.log('Operador invalido !!')





}

}