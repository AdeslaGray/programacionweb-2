// Clase que representa una película
class Pelicula {
  constructor(titulo, director) {
    this.titulo = titulo;
    this.director = director;
  }

  descripcion() {
    return `${this.titulo} - Dirigida por ${this.director}`;
  }
}

// Clase que administra el arreglo de películas
class GestorPeliculas {
  constructor() {
    this.peliculas = [];
  }

  agregar(pelicula) {
    this.peliculas.push(pelicula);
  }

  listar() {
    return this.peliculas.map(p => p.descripcion());
  }
}

// Instancia del gestor
const gestor = new GestorPeliculas();

// Conexión con el DOM
const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

formulario.addEventListener("submit", e => {
  e.preventDefault();
  const titulo = document.getElementById("titulo").value;
  const director = document.getElementById("director").value;

  const nuevaPelicula = new Pelicula(titulo, director);
  gestor.agregar(nuevaPelicula);

  mostrarLista();
  formulario.reset();
});

function mostrarLista() {
  lista.innerHTML = "";
  gestor.listar().forEach(desc => {
    const li = document.createElement("li");
    li.textContent = desc;
    lista.appendChild(li);
  });
}