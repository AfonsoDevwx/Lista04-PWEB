let temp = parseFloat(prompt("Digite a temperatura: \n"));
let escala = prompt("Digite (C para Celsius e F para Fahrenheit): \n");

if (escala.toUpperCase === "C") {
    let Fahrenheit = (temp * 9 / 5) + 32;
    console.log(`A tem temperatura em Fahrenheit é: \n ${Fahrenheit}`);
} else if (escala.toUpperCase() === "F") {
    let Celsius = (tem - 32) * 5 / 9;
    console.log(`A tem temperatura em Celsius é: \n ${Celsius}`);
} else {
    console.log("Escala inválida");
}