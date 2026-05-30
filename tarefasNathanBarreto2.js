const prompt = require('prompt-sync')()


// // 1. Peça ao usuário um número e exiba sua tabuada completa (de 1 a 10) usando um
// // laço for. Em seguida, pergunte se ele deseja ver outra tabuada e repita enquanto
// // a resposta for "sim".
// let resposta
// do {
//     let num = Number(prompt('Digite um número para ver a tabuada: '))
//     console.log(`TABUADA DO ${num}:`)
//     for (let i = 1; i <= 10; i++) {
//         console.log(`${num} * ${i} = ${num * i}`)
//     }
//     resposta = prompt('Você deseja ver outro numero? (sim para continuar): ').toLowerCase()
// } while (resposta == 'sim')

// ------------------------------------------------------

// 2. Leia um número inteiro positivo e, usando um laço while, calcule e exiba quantos
// dígitos ele possui. Trate o caso do número zero (que possui 1 dígito).

// let num = parseInt(prompt("Digite um numero inteiro e positivo: "))
// let contador = 0
// if (num == 0) {
//     console.log("Numero com 1 digito")
// } else {
//     let valor = num
//     while (num > 0) {
//        num = Math.floor(num / 10)
//         contador++
//     }
//     console.log(`O número ${valor} possui ${contador} digitos. `)
// }

// ------------------------------------------------------
// 3. Peça ao usuário quantos termos da sequência de Fibonacci deseja ver e exiba-os
// usando um laço for. Exemplo: 1, 1, 2, 3, 5, 8, 13...

// let qntTermos = parseInt(prompt('Digite a quantidade de termos de Fibonacci deseja ver: '))
// let termos = [0, 1]
// if (qntTermos >= 2) {
// for (let i = 2; i <= qntTermos; i++) {
//     let soma = termos[i-1] + termos[i-2]
//     termos.push(soma)
// }
// termos.shift()
// console.log(termos)
// }

// ------------------------------------------------------
// 4. Defina uma senha fixa no código. Peça ao usuário que a digite e, usando um laço
// do...while, permita no máximo 3 tentativas. Exiba se ele acertou ou se esgotou as
// tentativas.

// const senha = "Spid3rJaqu3s"
// let verifica = ''
// let contador = 0

// do {
//     verifica = prompt('Digite a senha: ')
//     contador = contador + 1
// } while (contador < 3 && verifica !== senha)

// if (verifica !== senha) {
//     console.log('Tentativas expiradas. ')
// } else console.log('Senha correta.')

// ------------------------------------------------------
// 5. Leia um número N e exiba todos os números primos entre 2 e N usando laços
// aninhados (for dentro de for). Exiba também a quantidade total de primos
// encontrados.

// let num = parseInt(prompt("Digite o numero maximo que deseja validar os primos. "))
// let totalPrimos = 0


// for (let i = 2; i <= num; i++) {
//     let primo = true
//     for (let j = 2; j < i; j++) {
//         if (i % j === 0) {
//             primo = false
//             break
//         }
//     }

//     if (primo) {
//         console.log(i)
//         totalPrimos++

//     }
// }
// console.log(`O total de numeros primos é ${totalPrimos}`)

// ------------------------------------------------------
// 6.1 Crie um array e leia via laço o nome e a nota de 5 alunos. Ao final, exiba: a média
// da turma, o nome do aluno com maior nota e o nome do aluno com menor nota.
// Não use funções prontas como Math.max().

// let notas = []
// let total = 0

// for (let i = 0; i < 5; i++) {
//     let nome
//     let nota
//     nome = prompt(`Digite o nome do ${i + 1} aluno: `)
//     nota = Number(prompt(`Digite a nota do ${i + 1} aluno: `))
//     notas[i] = { "nome": nome, "nota": nota }
// }

// for (let i = 0; i < notas.length; i++) {
//     total += notas[i].nota
// }

// let maiorNota = notas.reduce((aluno, alunoAtual) => {
//     return aluno.nota > alunoAtual.nota ? aluno : alunoAtual
// })

// let menorNota = notas.reduce((aluno, alunoAtual) => {
//     return aluno.nota < alunoAtual.nota ? aluno : alunoAtual
// })


// let media = total / notas.length
// console.log(`A média da turma foi de ${media}.`)
// console.log(`O aluno com a maior nota se chama ${maiorNota.nome} com nota ${maiorNota.nota}.`)
// console.log(`O aluno com a menor nota se chama ${menorNota.nome} com nota ${menorNota.nota}.`)

// ------------------------------------------------------

// 7. Simule um carrinho de compras: leia nomes e preços de produtos em um laço até
// o usuário digitar "sair". Armazene em arrays. Ao final, liste todos os itens, exiba o
// subtotal, aplique 10% de desconto se houver mais de 3 itens e mostre o total a
// pagar.

let carrinho = []
let produto = ''
let preco = 0


while (produto.toLowerCase() !== "sair") {
    produto = prompt('Digite um produto para adicionar ao carrinho. Digite Sair para continuar com a compra; ')

    if (produto.toLowerCase() !== "sair") {
        preco = parseFloat(prompt('Digite o preço do produto: '))
        carrinho.push({ "produto": produto, "preco": preco })
    }
}

let subtotal = carrinho.reduce((total, item) => total += item.preco, 0)

console.log(carrinho)
console.log(`SUBTOTAL: `, subtotal)

let totalAPagar = subtotal

if(carrinho.length >= 3){
    totalAPagar -= (subtotal * 10 / 100)
}

console.log(`TOTAL A PAGAR: ${totalAPagar}`)

//// NOVO TESTE DIRETO NOTEBOOK 345