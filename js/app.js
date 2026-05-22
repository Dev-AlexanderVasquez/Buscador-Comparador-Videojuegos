// 🔑 CONFIGURACIÓN DE LA API DE RAWG
// REEMPLAZA "TU_API_KEY_AQUÍ" con la clave real que copiaste de RAWG
const API_KEY = "TU_API_KEY_AQUÍ";
const URL_BASE = "https://api.rawg.io/api/games";

// Colección local para almacenar los dos juegos que se van a comparar
let juegosAComparar = [];

// Elementos del DOM
const gridJuegos = document.getElementById("gridJuegos");
const inputBusqueda = document.getElementById("inputBusqueda");
const btnBuscar = document.getElementById("btnBuscar");
const loader = document.getElementById("loader");
const tituloSeccion = document.getElementById("tituloSeccion");
const panelComparador = document.getElementById("panelComparador");

// 🌐 FUNCIÓN 1: Cargar datos desde el servidor externo (Asincronía pura)
async function buscarVideojuegos(termino = "") {
    // Mostrar spinner de carga y limpiar grid
    loader.classList.remove("hidden");
    gridJuegos.innerHTML = "";
    
    // Si no busca nada, cargamos los juegos populares por defecto del año actual
    let url = `${URL_BASE}?key=${API_KEY}&page_size=12`;
    if (termino.trim() !== "") {
        url += `&search=${encodeURIComponent(termino)}`;
        tituloSeccion.innerText = `Resultados para: "${termino}"`;
    } else {
        tituloSeccion.innerText = "Juegos Sugeridos";
    }

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error("Error en la respuesta del servidor");
        
        const datos = await respuesta.json();
        renderizarTarjetas(datos.results);
    } catch (error) {
        console.error("Hubo un fallo al consultar la API:", error);
        gridJuegos.innerHTML = `<p class="error-msg">⚠️ No se pudieron cargar los datos. Revisa tu conexión o tu API Key.</p>`;
    } finally {
        loader.classList.add("hidden"); // Ocultar spinner
    }
}

// 🎨 FUNCIÓN 2: Dibujar las tarjetas en la pantalla dinámicamente
function renderizarTarjetas(juegos) {
    if (!juegos || juegos.length === 0) {
        gridJuegos.innerHTML = `<p class="error-msg">No se encontraron videojuegos con ese nombre.</p>`;
        return;
    }

    juegos.forEach(juego => {
        // Formatear plataformas para visualización limpia
        const plataformas = juego.platforms ? juego.platforms.map(p => p.platform.name).join(", ") : "N/A";
        const imagenUrl = juego.background_image || "https://via.placeholder.com/400x250?text=No+Image";
        
        const tarjeta = document.createElement("div");
        tarjeta.className = "card-juego";
        tarjeta.innerHTML = `
            <img src="${imagenUrl}" alt="${juego.name}" class="card-img">
            <div class="card-body">
                <h4 class="card-title">${juego.name}</h4>
                <div class="card-meta">
                    <span class="rating-badge">⭐ ${juego.rating || "N/A"}</span>
                    <span class="fecha-badge">${juego.released ? juego.released.split("-")[0] : "S/F"}</span>
                </div>
                <p class="card-platforms"><strong>Plat:</strong> ${plataformas}</p>
                <button class="btn-add-comparar" onclick="seleccionarParaComparar(${juego.id}, '${juego.name.replace(/'/g, "\\'")}')">
                    ➕ Comparar juego
                </button>
            </div>
        `;
        gridJuegos.appendChild(tarjeta);
    });
}

// 📊 FUNCIÓN 3: Seleccionar un juego y pedir sus tiendas detalladas
window.seleccionarParaComparar = async function(idJuego, nombreJuego) {
    // Validar si ya está agregado para evitar duplicados
    if (juegosAComparar.some(j => j.id === idJuego)) {
        alert("Este videojuego ya está seleccionado en el comparador.");
        return;
    }

    // Máximo 2 juegos en simultáneo para un análisis limpio en pantalla
    if (juegosAComparar.length >= 2) {
        alert("El comparador está lleno. Remueve o limpia la comparación actual para añadir otro.");
        return;
    }

    // Pedir los detalles del juego específico (incluyendo tiendas)
    try {
        const respuestaJuego = await fetch(`${URL_BASE}/${idJuego}?key=${API_KEY}`);
        const datosDetallados = await respuestaJuego.json();

        // Pedir los enlaces reales de las tiendas asociadas a este juego
        const respuestaTiendas = await fetch(`${URL_BASE}/${idJuego}/stores?key=${API_KEY}`);
        const datosTiendas = await respuestaTiendas.json();

        // Armamos un objeto optimizado con lo que necesitamos
        const juegoOptimizado = {
            id: idJuego,
            nombre: nombreJuego,
            imagen: datosDetallados.background_image,
            rating: datosDetallados.metacritic || datosDetallados.rating || "N/A",
            lanzamiento: datosDetallados.released || "Desconocido",
            plataformas: datosDetallados.platforms ? datosDetallados.platforms.map(p => p.platform.name).slice(0, 4).join(", ") : "N/A",
            // Guardamos los enlaces limpios para el botón redireccionable target="_blank"
            enlacesTiendas: datosTiendas.results.map(t => {
                return { idTienda: t.store_id, url: t.url };
            })
        };

        juegosAComparar.push(juegoOptimizado);
        actualizarTablaComparativa();
        panelComparador.classList.remove("hidden"); // Despliega el panel lateral
    } catch (err) {
        console.error("Error al recopilar detalles del juego:", err);
    }
};

// 📐 FUNCIÓN 4: Construir y actualizar las filas de la tabla comparativa
function actualizarTablaComparativa() {
    // Captura de filas de la tabla
    const filaNombres = document.getElementById("filaNombres");
    const filaImagen = document.getElementById("filaImagen");
    const filaRating = document.getElementById("filaRating");
    const filaLanzamiento = document.getElementById("filaLanzamiento");
    const filaPlataformas = document.getElementById("filaPlataformas");
    const filaTiendas = document.getElementById("filaTiendas");

    // Limpiar celdas anteriores dejando el encabezado guía (la primera columna)
    filaNombres.innerHTML = "<th>Especificación</th>";
    filaImagen.innerHTML = "<td><strong>Portada</strong></td>";
    filaRating.innerHTML = "<td><strong>Nota Crítica (Meta)</strong></td>";
    filaLanzamiento.innerHTML = "<td><strong>Lanzamiento</strong></td>";
    filaPlataformas.innerHTML = "<td><strong>Plataformas</strong></td>";
    filaTiendas.innerHTML = "<td><strong>Dónde comprar</strong></td>";

    // Recorremos los juegos que estén guardados en el array de comparación (0, 1 o 2)
    juegosAComparar.forEach(juego => {
        // 1. Celda Nombre
        const thN = document.createElement("th");
        thN.innerText = juego.nombre;
        filaNombres.appendChild(thN);

        // 2. Celda Imagen
        const tdI = document.createElement("td");
        tdI.innerHTML = `<img src="${juego.imagen}" class="img-comparador">`;
        filaImagen.appendChild(tdI);

        // 3. Celda Rating
        const tdR = document.createElement("td");
        tdR.innerHTML = `<span class="meta-score">${juego.rating}</span>`;
        filaRating.appendChild(tdR);

        // 4. Celda Lanzamiento
        const tdL = document.createElement("td");
        tdL.innerText = juego.lanzamiento;
        filaLanzamiento.appendChild(tdL);

        // 5. Celda Plataformas
        const tdP = document.createElement("td");
        tdP.innerText = juego.plataformas;
        filaPlataformas.appendChild(tdP);

        // 6. Celda Tiendas con Link Oficial Redireccionable (target="_blank")
        const tdT = document.createElement("td");
        if(juego.enlacesTiendas.length > 0) {
            // Tomamos el primer enlace de tienda disponible para simplificar
            tdT.innerHTML = `<a href="${juego.enlacesTiendas[0].url}" target="_blank" class="btn-link-tienda">Ir a la tienda 🚀</a>`;
        } else {
            tdT.innerHTML = `<span style="color: #718096;">No disponible</span>`;
        }
        filaTiendas.appendChild(tdT);
    });
}

// 🛠️ EVENTOS DE CONTROL (ESCUCHADORES)
btnBuscar.addEventListener("click", () => {
    buscarVideojuegos(inputBusqueda.value);
});

inputBusqueda.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarVideojuegos(inputBusqueda.value);
});

document.getElementById("btnCerrarComparador").addEventListener("click", () => {
    panelComparador.classList.add("hidden");
});

document.getElementById("btnLimpiarComparador").addEventListener("click", () => {
    juegosAComparar = [];
    actualizarTablaComparativa();
    panelComparador.classList.add("hidden");
});

// Inicializar la app trayendo juegos populares por defecto
buscarVideojuegos();