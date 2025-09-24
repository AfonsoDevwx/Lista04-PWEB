let numero = prompt("Digite um número: \n ");


function verificarParImpar(numero) {
    return numero % 2 === 0 ? "Par" : "Impar";
}

console.log(verificarParImpar(numero));
