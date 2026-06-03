const readline = require ("readline-sync")

let a = readline.questionInt (`Escreva um numero inteiro: `)
let b = readline.questionInt (`Escolha outro numero inteiro:`)
let c = readline.questionInt (`Escolha mais um numero inteiro: `)

let maior = a 

if (b > maior){
    maior = b
}

if ( c > maior){
    maior = c
}
console.log (`O maior numero é ${maior}`)