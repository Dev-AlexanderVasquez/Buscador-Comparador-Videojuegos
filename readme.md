# 🎮 GameMatch - Buscador & Comparador Pro de Videojuegos

Una aplicación web interactiva estilo Dashboard (Modo Oscuro) diseñada para buscar, analizar y comparar las especificaciones, calificaciones y tiendas oficiales de compra de videojuegos en tiempo real. Este proyecto es una SPA (Single Page Application) pura que consume la API REST global de RAWG de forma 100% asíncrona en el cliente.

---

## 🚀 Características Destacadas

- **Consumo Asíncrono de API REST:** Conectividad robusta con el servidor externo de RAWG utilizando `fetch` y `async/await` para consultas masivas de datos en tiempo real.
- **Panel de Comparación Deslizable:** Interfaz avanzada que permite seleccionar hasta dos títulos en simultáneo, desplegando un panel lateral flotante mediante animaciones y transiciones de CSS optimizadas (`transform: translateX`).
- **Enrutamiento a Tiendas Oficiales:** Extracción dinámica de URLs de compra provistas por la API para inyectar enlaces seguros (`target="_blank"`) hacia plataformas como Steam, PlayStation Store o Xbox.
- **Interfaz "Gamer" Premium:** Maquetación responsiva con CSS Grid y Flexbox en un entorno de fondo oscuro que prioriza las carátulas de alta resolución y las microinteracciones con el usuario.
- **Control de Estados de Carga:** Gestión del ciclo de vida de la petición que muestra u oculta indicadores visuales de progreso (*spinners*) y mensajes de error controlados si falla el API Key o la red.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Estructuración semántica de componentes, tablas analíticas y barras de búsqueda.
- **CSS3 Avanzado:** Animaciones `@keyframes`, transiciones de interfaz, variables de color en modo oscuro y layouts responsivos independientes.
- **JavaScript Moderno (ES6+):** Lógica asíncrona, sanitización de strings dinámicos, filtros de colecciones (`.map()`, `.some()`) y manipulación del DOM.
- **RAWG API:** Base de datos externa utilizada para la extracción de registros reales de la industria del videojuego.

---

## 📂 Estructura del Proyecto

```text
Buscador-Comparador-Videojuegos/
│
├── css/
│   └── style.css      # Estilos del Dashboard, grillas y panel deslizante
├── js/
│   └── app.js         # Lógica asíncrona de peticiones y renderizado dinámico
├── index.html         # Esqueleto estructural de la SPA
└── README.md          # Documentación técnica
```

🔧 Inicialización Local
1.Clona el repositorio:
```
git clone 
cd Buscador-Comparador-Videojuegos
```
2.Abre el archivo js/app.js e introduce tu clave privada en la variable API_KEY.

3.Levanta el entorno ejecutando la extensión Live Server en tu Visual Studio Code.