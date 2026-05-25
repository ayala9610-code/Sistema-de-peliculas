// variables Y LOCALSTORAGE
let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];
// Variable para saber si estamos editando
let editando = false;
let idEditar = null;

const form = document.getElementById("movieForm");
const titulo = document.getElementById("titulo");
const director = document.getElementById("director");
const anio = document.getElementById("anio");
const categoria = document.getElementById("categoria");
const error = document.getElementById("error");

const lista = document.getElementById("listaPeliculas");
const buscar = document.getElementById("buscar");
const filtroCategoria = document.getElementById("filtroCategoria");
// metodo que valida los datos que se requieren del sistema 
function validarDatos() {

    if (titulo.value.trim().length < 2) {
        return "El titulo debe tener al menos 2 caracteres";
    }

    if (director.value.trim().length < 3) {
        return "El director debe tener al menos 3 caracteres";
    }

    if (anio.value < 1900 || anio.value > 2026) {
        return "El año debe estar entre 1900 y 2026";
    }

    if (categoria.value === "") {
        return "Debes seleccionar una categoría";
    }

    return null; 
}
// metodo para guardar en el LOCALSTORAGE
function guardarStorage() {
    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}
// metodo para mostrar las apeliculas 
function mostrarPeliculas(listaFiltrada = peliculas) {
    lista.innerHTML = "";
    listaFiltrada.forEach(peli => {
        lista.innerHTML += `
            <div class="card">
                <h3>${peli.titulo}</h3>
                <p><strong>Director:</strong> ${peli.director}</p>
                <p><strong>Año:</strong> ${peli.anio}</p>
                <p><strong>Categora:</strong> ${peli.categoria}</p>

                <button onclick="editar(${peli.id})">Editar</button>
                <button onclick="eliminar(${peli.id})">Eliminar</button>
            </div>
        `;
    });
}
// En este metodo se crea o editan las peliculas 
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const mensajeError = validarDatos();
    if (mensajeError) {
        error.textContent = mensajeError;
        return;
    }
    error.textContent = "";
    if (editando) {
        const index = peliculas.findIndex(p => p.id === idEditar);
        peliculas[index] = {
            id: idEditar,
            titulo: titulo.value,
            director: director.value,
            anio: anio.value,
            categoria: categoria.value
        };
        editando = false;
        idEditar = null;
    } else {
        const nuevaPeli = {
            id: Date.now(),
            titulo: titulo.value,
            director: director.value,
            anio: anio.value,
            categoria: categoria.value
        };

        peliculas.push(nuevaPeli);
    }
    guardarStorage();
    mostrarPeliculas();
    form.reset();
});
//funcion que elimina las peliculas 
function eliminar(id) {
    peliculas = peliculas.filter(p => p.id !== id);
    guardarStorage();
    mostrarPeliculas();
}
//metodo para editar 

function editar(id) {

    const peli = peliculas.find(p => p.id === id);
    titulo.value = peli.titulo;
    director.value = peli.director;
    anio.value = peli.anio;
    categoria.value = peli.categoria;
    editando = true;
    idEditar = id;
}
//filtro en tiempo real 
buscar.addEventListener("input", function() {
    const texto = buscar.value.toLowerCase();
    const filtradas = peliculas.filter(p =>
        p.titulo.toLowerCase().includes(texto)
    );
    mostrarPeliculas(filtradas);
});
// filtro por categoria 
filtroCategoria.addEventListener("change", function() {
    const cat = filtroCategoria.value;
    if (cat === "Todas") {
        mostrarPeliculas();
    } else {
        const filtradas = peliculas.filter(p => p.categoria === cat);
        mostrarPeliculas(filtradas);
    }
});

// para que se carge al inicio
mostrarPeliculas();