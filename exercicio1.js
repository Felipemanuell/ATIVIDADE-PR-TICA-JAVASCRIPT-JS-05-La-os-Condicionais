const leia = require ('readline-sync')

let numeroA, numeroB, numeroC, Resultado 

numeroA = leia.questionInt('Digite o valor de A ')

numeroB = leia.questionInt('Digite o valor de B ')

numeroC = leia.questionInt('Digite o valor de C ')

Resultado = numeroA + numeroB

if ( Resultado > numeroC )
    {console.log('A soma de A + B é maior do que C')
    } else if (Resultado < numeroC)
    {console.log('A soma de A + B é menor do que C')}
    else{
        console.log('A soma de A + B é igual a C')
    }