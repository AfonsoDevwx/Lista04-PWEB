const usuarioV = "Dono";
const senhaUser = 1234;

let usuario = prompt("Digite o seu nome: \n");
let senha = prompt("Digite a sua senha: \n");

if (usuario === usuarioV && senha === senhaUser) {
    console.log("Acesso permitido");
} else {
    console.log("Acesso negado");
}
