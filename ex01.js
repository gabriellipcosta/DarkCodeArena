const readline = require ("readline-sync")

// Crie um programa que leia um número inteiro informado pelo usuário.
// O programa deverá analisar o valor digitado e exibir:
// "Número positivo"

// → caso o número seja maior que zero.

// "Número negativo"

// → caso o número seja menor que zero.

// "Zero"
// → caso o valor digitado seja exatamente zero.




let numero = readline.questionInt (`Escolha um número: `)
console.log (`---RESULTADO---`)


if (numero > 0){
    console.log("É positivo")
}

else if (numero  < 0){
    console.log(`Número negativo`)
}

else {
    console.log (`É zero`)
}
