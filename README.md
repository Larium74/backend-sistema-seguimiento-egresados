# Backend SSE – Sistema de Seguimiento de Egresados (SENA)

Este repositorio contiene el **backend** (API REST) del sistema **SSE** (Sistema de Seguimiento de Egresados) del SENA. 
La aplicación está desarrollada con **JavaScript** sobre **Node.js**, utilizando **Express.js** y otras librerías necesarias para su correcto funcionamiento.

---

## 🏗 Arquitectura utilizada

El proyecto sigue la **arquitectura MRC** (**Modelo – Ruta – Controlador**), lo que permite mantener un código **modular**, **escalable** y **fácil de mantener**.

- **Modelos (Models)** → Encargados de la definición de la estructura de datos y la comunicación con la base de datos.
- **Rutas (Routes)** → Definen los endpoints de la API y direccionan las solicitudes hacia los controladores.
- **Controladores (Controllers)** → Contienen la lógica de negocio y procesan las solicitudes/respuestas.

---

## 🚀 Tecnologías utilizadas

- **Node.js**
- **Express.js**
- **MySQL / PostgreSQL**
- **Dotenv**
- **Cors**
- **Nodemon** (entorno de desarrollo)

---

## 📦 Instalación y ejecución local

Sigue los siguientes pasos para instalar y ejecutar el proyecto en tu entorno local.

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/Larium74/nuevo_backend_sena.git backend-sse
```

### 2️⃣ Ingresar al directorio y abrir en tu editor de código

```bash
cd backend-sse
code .
```

### 3️⃣ Instalar dependencias

Ejecuta el comando correspondiente al gestor de paquetes que uses.

Si usas npm:

```bash
npm install
```

### 4️⃣ Configurar variables de entorno

Renombra el archivo `example.env` a `.env`.

Modifica las variables para adaptarlas a tu entorno de base de datos y configuración.

Ejemplo:

```env
PORT=4000
HOST_DB=host_de_tu_base
NAME_DB=nombre_de_tu_base
USER_DB=usuario_de_tu_base
PASSWORD_DB=contraseña_de_tu_base
PORT_DB=puerto_de_tu_base
ACCOUNT_SECRET=tu_clave_secreta
```

### 5️⃣ Levantar el servidor en modo desarrollo

```bash
npm run dev
```

---

## 📂 Estructura del proyecto

La estructura del proyecto sigue el patrón MRC, organizada de la siguiente manera:

```
backend-sse/
│
├── src/
│   ├── config/            # Configuración general del proyecto (BD, variables de entorno)
│   ├── controllers/       # Controladores: lógica de negocio y manejo de peticiones
│   ├── models/            # Modelos: definición de la estructura de datos y conexión a la BD
│   ├── routes/            # Rutas: definen los endpoints y direccionan a los controladores
│   ├── app.js             # Archivo principal donde se configuran middlewares y rutas
│   └── server.js          # Punto de entrada de la aplicación
│
├── example.env            # Variables de entorno de ejemplo
├── package.json
├── README.md
└── ...
```

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Puedes usarlo y modificarlo libremente.