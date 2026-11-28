import promptSync from "prompt-sync";

const prompt = promptSync();

let opcion;

do {

    console.log("\n--- MENÚ CAFETERÍA ---");
    console.log("1. Consultar bebidas");
    console.log("2. Consultar alimentos");
    console.log("3. Consultar postres");
    console.log("4. Salir");

    opcion = Number(prompt("Seleccione una opción: "));

    if (opcion === 1) {
        console.log("Café, té y chocolate.");
    } else if (opcion === 2) {
        console.log("Sándwiches y hamburguesas.");
    } else if (opcion === 3) {
        console.log("Pasteles y galletas.");
    } else if (opcion === 4) {
        console.log("Gracias por utilizar el sistema.");
    } else {
        console.log("Opción no válida.");
    }

} while (opcion !== 4);