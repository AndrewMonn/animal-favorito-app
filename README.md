# 🐾 Aplicación de Animal Favorito

Una aplicación web simple de dos vistas construida con Node.js y Express que permite a los usuarios ingresar su animal favorito y verlo mostrado en una página especial.

## 📋 Descripción

Esta aplicación demuestra conceptos fundamentales de desarrollo web con Node.js:

-   Creación de un servidor HTTP con Express
-   Manejo de rutas y solicitudes
-   Procesamiento de datos de formularios
-   Servicio de archivos estáticos
-   Generación de contenido HTML dinámico


## ✨ Capturas de Pantalla

**Vista 1:**
![alt text](<public/Captura de pantalla_12-12-2025_182459_localhost.jpeg>)

**Vista 2:**
![alt text](<public/Captura de pantalla_12-12-2025_183716_localhost.jpeg>)

## ✨ Características

-   ✅ Interfaz moderna y responsiva
-   ✅ Validación de formularios en cliente y servidor
-   ✅ Animaciones y efectos visuales atractivos
-   ✅ Diseño adaptativo para móviles y escritorio
-   ✅ Ejemplos interactivos de animales
-   ✅ Información técnica detallada

## 🛠️ Tecnologías Utilizadas

-   **Node.js** - Entorno de ejecución de JavaScript
-   **Express** - Framework web para Node.js
-   **HTML5** - Estructura de las vistas
-   **CSS3** - Estilos y diseño responsivo
-   **JavaScript** - Interactividad en el cliente
-   **Font Awesome** - Iconos y elementos visuales
-   **Google Fonts** - Tipografías modernas

## 📁 Estructura del Proyecto

```
animal-favorito-app/
├── server.js              # Servidor principal con Node.js/Express
├── package.json           # Dependencias y configuración del proyecto
├── views/                 # Vistas HTML
│   ├── index.html         # Formulario para ingresar el animal
│   └── resultado.html     # Página que muestra el animal ingresado
└── public/                # Archivos estáticos
    └── style.css          # Estilos CSS para la aplicación
```

## 🚀 Instalación y Ejecución

### Prerrequisitos

-   Node.js (versión 14 o superior)
-   npm (normalmente viene con Node.js)

### Pasos para instalar

1. **Clonar o descargar el proyecto**

    ```bash
    git clone https://github.com/AndrewMonn/animal-favorito-app.git
    cd animal-favorito-app
    ```

2. **Instalar dependencias**

    ```bash
    npm install
    ```

3. **Iniciar la aplicación**

    ```bash
    npm run dev
    ```

4. **Abrir en el navegador**
    ```
    http://localhost:3000
    ```

## 🔧 Funcionamiento de la Aplicación

### Flujo de la Aplicación

1. **Página de inicio** (`/`)

    - El usuario ingresa el nombre de su animal favorito en el formulario
    - Validación en tiempo real en el navegador
    - Ejemplos interactivos disponibles

2. **Procesamiento del formulario** (`POST /procesar-animal`)

    - El servidor recibe los datos del formulario
    - Extrae el nombre del animal del cuerpo de la solicitud
    - Realiza procesamiento básico en el servidor

3. **Página de resultado** (`/mostrar-animal/:animal`)
    - Genera contenido HTML dinámico
    - Reemplaza el marcador `{{ANIMAL_FAVORITO}}` con el animal ingresado
    - Muestra información técnica sobre el proceso

### Rutas Disponibles

| Método | Ruta                      | Descripción                                   |
| ------ | ------------------------- | --------------------------------------------- |
| GET    | `/`                       | Muestra el formulario para ingresar el animal |
| POST   | `/procesar-animal`        | Procesa el formulario y muestra el resultado  |
| GET    | `/mostrar-animal/:animal` | Muestra un animal específico (parámetro URL)  |
| \*     | Cualquier otra            | Página de error 404 personalizada             |

## 📝 Documentación del Código

El código está completamente documentado en español con:

-   **Comentarios explicativos** en cada sección importante
-   **Explicaciones de flujo** en puntos críticos
-   **Notas técnicas** sobre decisiones de implementación

## 🎨 Diseño y Experiencia de Usuario

La aplicación cuenta con:

-   **Paleta de colores moderna** con azules, verdes y acentos en rojo
-   **Tipografías elegibles** (Poppins para títulos, Roboto para texto)
-   **Animaciones sutiles** para mejorar la interacción
-   **Diseño responsivo** que se adapta a cualquier dispositivo
-   **Elementos visuales** como iconos de Font Awesome
-   **Feedback visual** inmediato para acciones del usuario

## 🧪 Ejemplos de Uso

1. **Animales comunes**: Perro, Gato, Conejo, Pájaro
2. **Animales exóticos**: Elefante, Tigre, Delfín, Águila
3. **Animales inusuales**: Axolotl, Quokka, Pangolín, Narval

## 🔍 Funcionalidades Técnicas Detalladas

### En el Servidor (Node.js/Express)

-   Manejo de rutas con Express Router
-   Middleware para procesar formularios (`express.urlencoded`)
-   Servicio de archivos estáticos
-   Generación dinámica de HTML mediante reemplazo de plantillas
-   Manejo de errores personalizado (404, 500)

### En el Cliente (HTML/CSS/JS)

-   Validación de formularios en tiempo real
-   Interactividad con ejemplos de animales
-   Efectos visuales con CSS puro
-   Responsive design con media queries
-   Compartir resultados (Web Share API cuando disponible)

## 📱 Compatibilidad

-   ✅ Navegadores modernos (Chrome, Firefox, Safari, Edge)
-   ✅ Dispositivos móviles (iOS, Android)
-   ✅ Tablets y dispositivos táctiles
-   ✅ Lectores de pantalla (accesibilidad básica)

## 🔄 Posibles Mejoras Futuras

1. **Base de datos**: Almacenar animales ingresados
2. **Autenticación**: Sistema de usuarios
3. **Galería**: Mostrar imágenes de animales
4. **API REST**: Endpoints para aplicaciones externas
5. **Internacionalización**: Soporte para múltiples idiomas
6. **Tests**: Pruebas unitarias e integrales

## 👨‍💻 Autor

Andres Luna C.

-   GitHub: [AndrewMonn](https://github.com/AndrewMonn)
-   LinkedIn: [Andres Luna C.](https://linkedin.com/in/Andrwmonn)

## 🙏 Agradecimientos

-   [Express.js](https://expressjs.com/) - Framework web minimalista
-   [Font Awesome](https://fontawesome.com/) - Iconos vectoriales
-   [Google Fonts](https://fonts.google.com/) - Tipografías gratuitas
-   [Node.js](https://nodejs.org/) - Entorno de ejecución de JavaScript

## ⚠️ Solución de Problemas

### Problema: El servidor no inicia

**Solución**: Verifica que Node.js esté instalado correctamente:

```bash
node --version
```

### Problema: Error de puerto en uso

**Solución**: Cambia el puerto en `server.js`:

```javascript
const PORT = 3001; // o cualquier otro puerto disponible
```

### Problema: Los estilos no se cargan

**Solución**: Verifica la ruta del middleware de archivos estáticos en `server.js`:

```javascript
app.use(express.static(path.join(__dirname, "public")));
```

---

<div align="center">
  
  **✨ ¡Disfruta explorando la aplicación! ✨**
  
  <sub>Hecho con ❤️ y JavaScript</sub>
</div>
