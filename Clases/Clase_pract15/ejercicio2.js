let saldo = 500;
let opciones = [1, 2, 3];
let retiros = [150];

let posicionOpcion = 0;
let posicionRetiro = 0;
let opcion;

do {
    opcion = opciones[posicionOpcion];
    posicionOpcion++;

    switch (opcion) {
        case 1:
            console.log(`Saldo actual: $${saldo.toFixed(2)}`);
            break;

        case 2:
            let cantidadRetiro = retiros[posicionRetiro];
            posicionRetiro++;

            if (cantidadRetiro <= saldo) {
                saldo -= cantidadRetiro;
                console.log(`Retiro realizado: $${cantidadRetiro.toFixed(2)}`);
                console.log(`Saldo restante: $${saldo.toFixed(2)}`);
            } else {
                console.log("Fondos insuficientes");
            }
            break;

        case 3:
            console.log("Gracias por utilizar el cajero automático");
            break;

        default:
            console.log("Opción inválida");
            break;
    }

} while (opcion !== 3);