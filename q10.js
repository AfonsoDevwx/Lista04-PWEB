let ano = parseInt(prompt("Digite um ano: \n"));

if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 == 0)) {
    console.log(`${ano} Este ano é bissesto.`);
} else {
    console.log(`${ano} Este ano não é bissesto.`)
}