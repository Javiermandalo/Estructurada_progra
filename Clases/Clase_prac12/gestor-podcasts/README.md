# Gestor de episodios de podcast

CRUD interactivo por consola desarrollado en Node.js. La temática es original y administra episodios de podcast en lugar de productos, mascotas, libros o clientes.

## Datos de cada episodio

- `codigo`: identificador único, validado sin distinguir mayúsculas y minúsculas.
- `titulo`: título del episodio.
- `anfitrion`: persona que presenta el episodio.
- `categoria`: tema general del episodio.
- `duracion`: duración en minutos.

## Arquitectura

```text
gestor-podcasts/
├── data/podcasts.json       # Se crea automáticamente si no existe
├── index.js                 # Menú principal y switch
├── insertar.js              # Alta de episodios
├── mostrar.js               # Consulta de episodios
├── actualizar.js            # Edición de episodios
├── eliminar.js              # Baja de episodios
├── persistencia.js          # Lectura y escritura con fs
├── utilidades.js            # Preguntas y validaciones compartidas
└── package.json
```

## Ejecución

Se necesita Node.js instalado. Desde esta carpeta, ejecutar:

```bash
npm start
```

El programa muestra las opciones `1. Insertar`, `2. Mostrar`, `3. Actualizar`, `4. Eliminar` y `5. Salir`. Los cambios quedan guardados permanentemente en `data/podcasts.json`.
