# 🎮 Tres en Raya — Futurista

Un juego de **Tres en Raya (Tic-Tac-Toe)** moderno, minimalista y futurista, desarrollado con **JavaScript (ES Modules)**, **TailwindCSS** y **Node.js (Express + SQLite)**.  
El proyecto está diseñado priorizando la **experiencia de usuario**, la **responsividad**, la **calidad del código** y principios de **SOLID**.

---

## 🚀 Características principales

- 🎨 **Diseño futurista y agradable** con **modo oscuro y claro** que afecta toda la interfaz.
- 👥 **Dos jugadores personalizados**: introduce los nombres antes de comenzar y el juego reflejará quién es **X** y quién es **O**.
- 🏆 **Animación de línea ganadora** que resalta la jugada final.
- 📊 **Historial de partidas** con nombre de jugadores, resultado (X, O o empate) y hora exacta.
- 🔄 **Funciones adicionales**: reiniciar, deshacer jugada, marcador global.
- 📱 **Interfaz responsive**: se adapta tanto a pantallas grandes como móviles.
- 🗃 **Base de datos SQLite** para guardar estadísticas de partidas.

---

## 📂 Estructura del proyecto

tic-tac-toe-pro/
├── client/ # Frontend (UI)
│ ├── index.html
│ └── src/
│ ├── app.js # Orquestador principal
│ ├── gameLogic.js # Reglas y lógica del juego
│ └── ui.js # Renderizado y control de la interfaz
│
├── server/ # Backend (API)
│ ├── routes/
│ │ ├── games.js # Rutas para registrar partidas
│ │ └── stats.js # Rutas para estadísticas
│ ├── db.js # Configuración SQLite
│ └── server.js # Servidor Express
│
├── package.json
└── README.md

yaml
Copiar código

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/tic-tac-toe-pro.git
cd tic-tac-toe-pro/server
