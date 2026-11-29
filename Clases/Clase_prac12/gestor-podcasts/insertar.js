const { leerPodcasts, guardarPodcasts } = require('./persistencia');
const { pedirTexto, pedirDuracion, esCodigoIgual } = require('./utilidades');

async function insertarPodcast(rl) {
  const podcasts = leerPodcasts();
  const codigo = await pedirTexto(rl, 'Código único del episodio: ');

  if (!codigo) {
    console.log('El código no puede quedar vacío. Operación cancelada.');
    return;
  }

  const codigoRepetido = podcasts.some((podcast) =>
    esCodigoIgual(podcast.codigo, codigo)
  );

  if (codigoRepetido) {
    console.log('Error: ya existe un episodio con ese código.');
    return;
  }

  const titulo = await pedirTexto(rl, 'Título del episodio: ');
  const anfitrion = await pedirTexto(rl, 'Nombre del anfitrión: ');
  const categoria = await pedirTexto(rl, 'Categoría: ');
  const duracion = await pedirDuracion(rl);

  if (!titulo || !anfitrion || !categoria) {
    console.log('Título, anfitrión y categoría son obligatorios. Operación cancelada.');
    return;
  }

  podcasts.push({ codigo, titulo, anfitrion, categoria, duracion });
  guardarPodcasts(podcasts);
  console.log('Episodio insertado correctamente.');
}

module.exports = insertarPodcast;
