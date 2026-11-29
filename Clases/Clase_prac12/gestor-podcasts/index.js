const readline = require('readline');
const insertarPodcast = require('./insertar');
const mostrarPodcasts = require('./mostrar');
const actualizarPodcast = require('./actualizar');
const eliminarPodcast = require('./eliminar');
const { preguntar } = require('./utilidades');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu() {
  console.log('\n===== GESTOR DE EPISODIOS DE PODCAST =====');
  console.log('1. Insertar');
  console.log('2. Mostrar');
  console.log('3. Actualizar');
  console.log('4. Eliminar');
  console.log('5. Salir');
}

async function iniciar() {
  let opcion = '';

  do {
    mostrarMenu();
    opcion = (await preguntar(rl, 'Seleccione una opción: ')).trim();

    switch (opcion) {
      case '1':
        await insertarPodcast(rl);
        break;
      case '2':
        mostrarPodcasts();
        break;
      case '3':
        await actualizarPodcast(rl);
        break;
      case '4':
        await eliminarPodcast(rl);
        break;
      case '5':
        console.log('Programa finalizado.');
        break;
      default:
        console.log('Opción no válida. Intente de nuevo.');
    }
  } while (opcion !== '5');

  rl.close();
}

iniciar().catch((error) => {
  console.error(`Ocurrió un error: ${error.message}`);
  rl.close();
});
