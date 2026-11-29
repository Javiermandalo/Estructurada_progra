const { leerPodcasts, guardarPodcasts } = require('./persistencia');
const { pedirTexto, esCodigoIgual } = require('./utilidades');

async function eliminarPodcast(rl) {
  const podcasts = leerPodcasts();
  const codigo = await pedirTexto(rl, 'Código del episodio que desea eliminar: ');
  const indice = podcasts.findIndex((podcast) =>
    esCodigoIgual(podcast.codigo, codigo)
  );

  if (indice === -1) {
    console.log('No se encontró un episodio con ese código.');
    return;
  }

  const [eliminado] = podcasts.splice(indice, 1);
  guardarPodcasts(podcasts);
  console.log(`Episodio "${eliminado.titulo}" eliminado correctamente.`);
}

module.exports = eliminarPodcast;
