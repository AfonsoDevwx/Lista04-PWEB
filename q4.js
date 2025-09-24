let num1 = prompt("Digite um valor: \n ");
let num2 = prompt("Digite um valor: \n ");
let = resultado;

switch (operador) {
    case "+":
        resulatdo = num1 + num2;
        break;

    case "-":
        resultado = num1 - num2;
        break;

    case "*":
        resultado = num2 !== 0 ? num1 / num2 : "Divisão por zero";
        break;

    case "/":
        resultado = num1 / num2;
        break;

    default:
        resultado = "Opção inválida";
}

console.log(`Resultado: ${resultado}`);