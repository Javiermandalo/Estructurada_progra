const { leerPodcasts, guardarPodcasts } = require('./persistencia');
const { pedirTexto, pedirDuracion, esCodigoIgual } = require('./utilidades');

async function actualizarPodcast(rl) {
  const podcasts = leerPodcasts();
  const codigoActual = await pedirTexto(rl, 'Código del episodio que desea actualizar: ');
  const indice = podcasts.findIndex((podcast) =>
    esCodigoIgual(podcast.codigo, codigoActual)
  );

  if (indice === -1) {
    console.log('No se encontró un episodio con ese código.');
    return;
  }

  const nuevoCodigo = await pedirTexto(rl, 'Nuevo código único: ');
  const codigoRepetido = podcasts.some((podcast, posicion) =>
    posicion !== indice && esCodigoIgual(podcast.codigo, nuevoCodigo)
  );

  if (!nuevoCodigo || codigoRepetido) {
    console.log('Error: el nuevo código está vacío o ya pertenece a otro episodio.');
    return;
  }

  const titulo = await pedirTexto(rl, 'Nuevo título: ');
  const anfitrion = await pedirTexto(rl, 'Nuevo anfitrión: ');
  const categoria = await pedirTexto(rl, 'Nueva categoría: ');
  const duracion = await pedirDuracion(rl);

  if (!titulo || !anfitrion || !categoria) {
    console.log('Título, anfitrión y categoría son obligatorios. Operación cancelada.');
    return;
  }

  podcasts[indice] = { codigo: nuevoCodigo, titulo, anfitrion, categoria, duracion };
  guardarPodcasts(podcasts);
  console.log('Episodio actualizado correctamente.');
}

module.exports = actualizarPodcast;
