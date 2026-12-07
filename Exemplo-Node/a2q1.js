import PromptSync from "prompt-sync"

const prompt = PromptSync()

console.log(`## cardapio ##
    1 - burguer - R$ 19,50
    2 - x-burguer - R$ 21,50
    3 - x-salada - R$ 23,50
    4 - x-bacon - R$ 24,50
    5 - x-bacon egg - R$ 25,50
    6 - x-tudo - R$ 25,50
    7 - caipira - R$ 22,50
    `)

    let opcao = Number(prompt('Digite de 1 a 7 para escolher seu pedido:'))

    let qtdade = Number(prompt('Digita a quantidade: '))
    switch(opcao){
        case 1:
            console.log('Pedido: ', qtdade, 'burguer Total: ', qtdade*19,50)
        break

        case 2:
            console.log('Pedido:', qtdade, 'x-burguer Total: ', qtdade*21,50)
        break

        case 3:
            console.log('Pedido:', qtdade, 'x-salada Total: ', qtdade*23,50)
        break

        case 4:
            console.log('Pedido:', qtdade, 'x-bacon Total: ', qtdade*24,50)
        break

        case 5:
            console.log('Pedido:', qtdade, 'x-bacon egg Total: ', qtdade*25,50)
        break

        case 6:
            console.log('Pedido:', qtdade, 'x-tudo Total: ', qtdade*25,50)
        break

        case 7:
            console.log('Pedido:', qtdade, 'caipira Total: ', qtdade*22,50)
        break

        default:
            console.log('Número invalido !! Escolha de 1 a 7.')

    }
