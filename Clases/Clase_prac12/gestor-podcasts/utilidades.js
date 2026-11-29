function preguntar(rl, mensaje) {
  return new Promise((resolve) => rl.question(mensaje, resolve));
}

function limpiar(texto) {
  return texto.trim();
}

function esCodigoIgual(codigoA, codigoB) {
  return limpiar(codigoA).toLowerCase() === limpiar(codigoB).toLowerCase();
}

function pedirTexto(rl, mensaje) {
  return preguntar(rl, mensaje).then(limpiar);
}

async function pedirDuracion(rl) {
  let duracion;

  do {
    const respuesta = await pedirTexto(rl, 'Duración en minutos: ');
    duracion = Number(respuesta);

    if (!Number.isInteger(duracion) || duracion <= 0) {
      console.log('La duración debe ser un número entero mayor que cero.');
    }
  } while (!Number.isInteger(duracion) || duracion <= 0);

  return duracion;
}

module.exports = {
  preguntar,
  pedirTexto,
  pedirDuracion,
  esCodigoIgual
};
