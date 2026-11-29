const { leerPodcasts } = require('./persistencia');

function mostrarPodcasts() {
  const podcasts = leerPodcasts();

  if (podcasts.length === 0) {
    console.log('No hay episodios registrados.');
    return;
  }

  console.log('\n--- EPISODIOS REGISTRADOS ---');
  podcasts.forEach((podcast, indice) => {
    console.log(`\nEpisodio ${indice + 1}`);
    console.log(`Código: ${podcast.codigo}`);
    console.log(`Título: ${podcast.titulo}`);
    console.log(`Anfitrión: ${podcast.anfitrion}`);
    console.log(`Categoría: ${podcast.categoria}`);
    console.log(`Duración: ${podcast.duracion} minutos`);
  });
}

module.exports = mostrarPodcasts;
