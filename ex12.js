//12 - Contador de Números Positivos
//Peça 10 números ao usuário.
//Ao final:
//Mostre quantos números positivos foram digitados.

const readline = require ("readline-sync")

for (let i = 0; i < 10; i ++){
    let usuario = readline.questionInt ("Digite um numero inteiro: ")
if (usuario > 0){
    console.log ("O numero é positivo")
} else {
    console.log ("O número é negativo")
}
}


