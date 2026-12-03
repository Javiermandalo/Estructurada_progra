let numero = 12345;
let numeroOriginal = numero;
let sumaDigitos = 0;

while (numero > 0) {
    let ultimoDigito = numero % 10;

    sumaDigitos += ultimoDigito;

    numero = Math.floor(numero / 10);
}

console.log(`Número ingresado: ${numeroOriginal}`);
console.log(`Suma de sus dígitos: ${sumaDigitos}`);