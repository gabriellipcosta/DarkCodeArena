//11 - Fatorial
//Peça um número inteiro positivo.
//Calcule e exiba o fatorial desse número.
//Obs: Fatorial é o resultado da multiplicação desse número por todos os
//seus antecessores até chegar no 1

const readline = require ("readline-sync")

let n = readline.questionInt("Digite um número inteiro: ")
let fatorial = 1

for (let i = 0; i < n; i ++){
    fatorial *= (n - i)
}
console.log(`O fatorial de ${n} é ${fatorial}`)