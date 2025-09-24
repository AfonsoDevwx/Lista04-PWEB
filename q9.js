let tipo = prompt("Digite seu tipo (Estudante, aposentado ou regular): \n");
let desconto;

switch (tipo) {
    case "estudante":
        desconto = "50% de desconto";
        break;
    case "aposentado":
        desconto = "30% de desconto";
        break;
    case "regular":
        desconto = "Sem desconto";
        break;
    default:
        desconto = "Tipo de cliente inválido";
}

console.log(desconto);