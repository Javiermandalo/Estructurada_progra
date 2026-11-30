import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const calcularDescargas = (espacio, peso) => {
    let archivosDescargados = 0;
    let espacioRestante = espacio;

    while (espacioRestante >= peso) {
        archivosDescargados++;
        espacioRestante -= peso;

        console.log(`Archivo #${archivosDescargados} descargado, espacio restante: ${espacioRestante} MB`);
    }

    console.log(`Total de archivos descargados: ${archivosDescargados}`);
    console.log(`Espacio sobrante en disco: ${espacioRestante} MB`);
    rl.close();
};

rl.question("Ingrese el espacio disponible en disco (MB): ", (espacio) => {
    espacio = Number(espacio);

    rl.question("Ingrese el peso de cada archivo (MB): ", (peso) => {
        peso = Number(peso);
        calcularDescargas(espacio, peso);
    });
});