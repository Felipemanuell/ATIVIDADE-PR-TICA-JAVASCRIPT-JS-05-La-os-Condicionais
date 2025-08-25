// Escreva um algoritmo que leia um número inteiro via teclado e mostre na tela uma mensagem indicando se este número é par ou ímpar e se o número é positivo ou negativo. Veja os exemplos abaixo:


const leia = require ('readline-sync')

let numero, numero2 

numero = leia.questionInt('Digite um numero ')

if ( numero % 2 == 0  ){
    console.log('O número é par')
}
else {
    console.log('O numero é impar')
}

if ( numero < 0){
    console.log('e negativo')
}
else {
    console.log('e positivo')
}