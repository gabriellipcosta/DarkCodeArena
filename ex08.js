// Crie um programa que pergunte quantos alunos existem em uma turma.

// Depois disso:
// Leia a nota de cada aluno.
// Calcule a média da turma.

// Informe:
// A média final
// Quantos alunos ficaram acima da média
// Quantos ficaram abaixo da média

const readline = require ("readline-sync")

let Alunostotal = readline.questionInt (` Quantos alunos tem em na turma? `)
let soma = 0
let notas = []

for( let i = 1; i <= Alunostotal; i++){
    let nota = readline.questionFloat (`Qual a nota do aluno ${i}? `)
    soma = soma + nota 

    notas.push(nota)
}
let media = soma / Alunostotal
let acimaMedia = 0
let abaixoMedia = 0

for (let i = 0; i < notas.length; i++){
    if(notas[i] > media){
        acimaMedia++
    } else {
        abaixoMedia++
    }
}

console.log (`a media da turma é ${media}`)
console.log(`${acimaMedia} alunos ficaram acima da media`)
console.log(`${abaixoMedia} alunos ficaram abaixo da media`)



