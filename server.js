/**
 * Servidor Node.js con Express para la aplicación de animal favorito
 *
 * Esta aplicación tiene dos vistas:
 * 1. Un formulario para ingresar el nombre de un animal
 * 2. Una página que muestra el animal ingresado
 */

// Importar módulos necesarios
const express = require("express");
const path = require("path");
const fs = require("fs");

// Crear una instancia de la aplicación Express
const app = express();

// Definir el puerto en el que se ejecutará el servidor
const PORT = process.env.PORT || 3000;

// Middleware para procesar datos de formularios
app.use(express.urlencoded({ extended: true }));

// Middleware para servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, "public")));

// Middleware para registrar las solicitudes en la consola
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

/**
 * Ruta principal - Sirve el formulario para ingresar el animal
 *
 * Método: GET
 * Ruta: /
 * Acción: Muestra el formulario en index.html
 */
app.get("/", (req, res) => {
    // Leer el archivo HTML del formulario
    fs.readFile(
        path.join(__dirname, "views", "index.html"),
        "utf8",
        (err, data) => {
            if (err) {
                // Si hay error al leer el archivo, enviar error 500
                console.error("Error al leer index.html:", err);
                res.status(500).send("Error interno del servidor");
                return;
            }
            // Enviar el contenido del archivo HTML
            res.send(data);
        }
    );
});

/**
 * Ruta para procesar el formulario - Recibe el nombre del animal
 *
 * Método: POST
 * Ruta: /procesar-animal
 * Acción: Procesa el animal enviado y redirige a la página de resultado
 */
app.post("/procesar-animal", (req, res) => {
    // Obtener el nombre del animal del cuerpo de la solicitud
    const nombreAnimal = req.body.animal || "Animal no especificado";

    console.log(`Animal recibido: ${nombreAnimal}`);

    // Leer el archivo HTML de resultado
    fs.readFile(
        path.join(__dirname, "views", "resultado.html"),
        "utf8",
        (err, data) => {
            if (err) {
                // Si hay error al leer el archivo, enviar error 500
                console.error("Error al leer resultado.html:", err);
                res.status(500).send("Error interno del servidor");
                return;
            }

            // Reemplazar el marcador de posición con el nombre del animal
            const htmlModificado = data.replace(
                "{{ANIMAL_FAVORITO}}",
                nombreAnimal
            );

            // Enviar la página HTML modificada
            res.send(htmlModificado);
        }
    );
});

/**
 * Ruta alternativa para mostrar resultado con parámetro en la URL
 *
 * Método: GET
 * Ruta: /mostrar-animal/:animal
 * Acción: Muestra el animal pasado como parámetro en la URL
 */
app.get("/mostrar-animal/:animal", (req, res) => {
    // Obtener el nombre del animal de los parámetros de la URL
    const nombreAnimal = req.params.animal || "Animal no especificado";

    // Leer el archivo HTML de resultado
    fs.readFile(
        path.join(__dirname, "views", "resultado.html"),
        "utf8",
        (err, data) => {
            if (err) {
                console.error("Error al leer resultado.html:", err);
                res.status(500).send("Error interno del servidor");
                return;
            }

            // Reemplazar el marcador de posición con el nombre del animal
            const htmlModificado = data.replace(
                "{{ANIMAL_FAVORITO}}",
                nombreAnimal
            );

            // Enviar la página HTML modificada
            res.send(htmlModificado);
        }
    );
});

/**
 * Ruta para manejar errores 404 - Página no encontrada
 *
 * Esta ruta se ejecuta cuando ninguna otra ruta coincide con la solicitud
 */
app.use((req, res) => {
    res.status(404).send(`
        <h1>Error 404 - Página no encontrada</h1>
        <p>La página que buscas no existe.</p>
        <a href="/">Volver al inicio</a>
    `);
});

/**
 * Iniciar el servidor y escuchar en el puerto especificado
 *
 * @param {number} PORT - Puerto en el que escucha el servidor
 */
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log("Presiona Ctrl+C para detener el servidor");
});

/**
 * Manejo de señales para una terminación adecuada del servidor
 */
process.on("SIGINT", () => {
    console.log("\nServidor detenido");
    process.exit(0);
});
