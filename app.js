// --- PARTE A: LEER Y ACTUALIZAR ---
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// Leer data-id del HTML y ponerlo en el span
idInterno.textContent = nota.dataset.id;

btnCambiarTitulo.addEventListener("click", () => {
    titulo.textContent = "Panel de Noticias (Actualizado)";
});

btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

btnCambiarImagen.addEventListener("click", () => {
    const nuevaImg = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
    imgNota.setAttribute("src", nuevaImg);
    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

// --- PARTE B: AGREGAR Y ELIMINAR ---
const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

function crearItem(titulo, tag) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete" style="color:red;">Eliminar</button>
    </div>
  `;

    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;
    li.querySelector(".muted").textContent = `Creado: ${new Date().toLocaleTimeString()}`;

    return li;
}

formAdd.addEventListener("submit", (e) => {
    e.preventDefault();
    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const nuevoItem = crearItem(tituloVal, tagVal);
    lista.prepend(nuevoItem); // Agregar al inicio de la lista

    formAdd.reset();
    inpTitulo.focus();
});

// Delegación de eventos para botones de la lista
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = e.target.closest(".item");
    const action = btn.dataset.action;

    if (action === "delete") {
        li.remove();
    }
    if (action === "toggle") {
        li.classList.toggle("destacada");
    }
});

// --- PARTE C: RETO (BÚSQUEDA) ---
const inpBusqueda = document.querySelector("#inpBusqueda");

inpBusqueda.addEventListener("input", (e) => {
    const filtro = e.target.value.toLowerCase();
    const todosLosItems = lista.querySelectorAll(".item");

    todosLosItems.forEach(item => {
        const contenido = item.textContent.toLowerCase();
        // Si el texto coincide con lo buscado, se muestra, si no se oculta
        item.style.display = contenido.includes(filtro) ? "flex" : "none";
    });
});