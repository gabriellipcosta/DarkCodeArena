// Uma loja oferece descontos de acordo com o valor da compra:
// Compras acima de R$ 500 → desconto de 20%
// Compras entre R$ 200 e R$ 500 → desconto de 10%
// Compras abaixo de R$ 200 → sem desconto


// Crie um programa que leia o valor da compra e informe:
// 1.O valor original
// 2.O percentual de desconto
// 3.O valor final da compra

const readline = require ("readline-sync")

let compra = readline.questionFloat (`Qual valor da sua compra? `)
let percentualDesconto = 0


if (compra > 500){
    percentualDesconto = (compra * 0.2)
    console.log(`desconto de 20%`)
}

else if (compra > 200 && compra < 500){
    percentualDesconto = (compra * 0.1)
    console.log (`desconto de 10%`)
} 

else {
    console.log (`sem desconto`)
}

let total= (compra - percentualDesconto)
console.log(`                                                              `)
console.log(`RESULTADO`)
console.log(`Valor da compra: ${compra}`)
console.log(`valor do desconto: ${percentualDesconto}`)
console.log(`valor total: ${total}`)