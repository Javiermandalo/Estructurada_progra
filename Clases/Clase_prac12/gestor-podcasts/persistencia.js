const fs = require('fs');
const path = require('path');

const carpetaDatos = path.join(__dirname, 'data');
const archivoDatos = path.join(carpetaDatos, 'podcasts.json');

function asegurarArchivo() {
  if (!fs.existsSync(carpetaDatos)) {
    fs.mkdirSync(carpetaDatos, { recursive: true });
  }

  if (!fs.existsSync(archivoDatos)) {
    fs.writeFileSync(archivoDatos, '[]', 'utf8');
  }
}

function leerPodcasts() {
  asegurarArchivo();

  const contenido = fs.readFileSync(archivoDatos, 'utf8');
  const podcasts = JSON.parse(contenido);

  if (!Array.isArray(podcasts)) {
    throw new Error('El archivo de datos debe contener una lista de podcasts.');
  }

  return podcasts;
}

function guardarPodcasts(podcasts) {
  asegurarArchivo();
  fs.writeFileSync(archivoDatos, JSON.stringify(podcasts, null, 2), 'utf8');
}

module.exports = {
  leerPodcasts,
  guardarPodcasts
};
