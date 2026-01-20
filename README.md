# Lista de Tareas (TODO List)

Este es una simple aplicación de consola (CLI) construida en Node.js para gestionar una lista de tareas. Permite crear, listar, completar y borrar tareas de manera interactiva.

## Descripción

El proyecto es una herramienta de línea de comandos que ayuda a organizar tareas pendientes. Utiliza un archivo JSON local para persistir la información, por lo que tus tareas se guardan incluso después de cerrar la aplicación.

## Características

- **Crear Tareas**: Añade nuevas tareas a tu lista con una descripción.
- **Listar Tareas**: Visualiza todas las tareas, indicando si están completadas o pendientes.
- **Filtrar Tareas**:
  - Ver solo tareas completadas.
  - Ver solo tareas pendientes.
- **Completar Tareas**: Marca tareas como completadas o pendientes interactivamente (toggle).
- **Borrar Tareas**: Elimina tareas que ya no necesitas.
- **Persistencia de Datos**: Las tareas se guardan automáticamente en `./db/data.json`.

## Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución.
- **Inquirer.js (v8)**: Para crear la interfaz de línea de comandos interactiva.
- **Colors**: Para dar estilo y color a la salida de la consola.
- **UUID**: Para generar identificadores únicos para cada tarea.

## Instalación y Uso

1. **Clonar o descargar** el repositorio.
2. Abrir la terminal en la carpeta del proyecto.
3. Instalar las dependencias:
   ```bash
   npm install
   ```
4. Ejecutar la aplicación:
   ```bash
   node app.js
   ```

## Estructura del Proyecto

- `app.js`: Punto de entrada de la aplicación.
- `helpers/`: Contiene lógica auxiliar para `inquirer` (menús, inputs) y gestión de archivos.
- `models/`: Definición de clases `Tarea` y `Tareas`.
- `db/`: Carpeta donde se almacena el archivo de base de datos (`data.json`).
