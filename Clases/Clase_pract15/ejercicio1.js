const contraseñaCorrecta = "admin123";
const intentosRealizados = ["1234", "admin12", "admin123"];

let intento = 0;
let accesoConcedido = false;

while (intento < 3 && accesoConcedido === false) {
    let contraseñaIngresada = intentosRealizados[intento];

    console.log(`Intento ${intento + 1}: ${contraseñaIngresada}`);

    if (contraseñaIngresada === contraseñaCorrecta) {
        accesoConcedido = true;
        console.log("Acceso concedido");
    } else {
        console.log("Contraseña incorrecta");
    }

    intento++;
}

if (accesoConcedido === false) {
    console.log("Cuenta bloqueada");
}