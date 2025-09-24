let num1 = parseFloat(prompt("Digite o número: \n"));
let num2 = parseFloat(prompt("Digite o número: \n"));
let num3 = parseFloat(prompt("Digite o número: \n"));

let maior;

if (num1 >= num2 && num1 >= num3) {
  maior = num1;
} else if (num2 >= num1 && num2 >= num3) {
  maior = num2;
} else {
  maior = num3;
}

console.log(`O maior é ${maior}`);
