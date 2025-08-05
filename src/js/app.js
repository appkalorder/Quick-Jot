//DECLARACION DE VARIABLES GLOBALES
let MAIN;
let MODAL_POST;
let BTN_UPLOAD_POST;
let BTN_CLOSE_POST;

//FUNCIONES
const showpostmodal = () => {
    MAIN.style.display = "none";
    MODAL_POST.style.display = "block";
    setTimeout(() => {
        MODAL_POST.style.transform = "translateY(0)";
    }, 1);
};

const hidepostmodal = () => {
    MODAL_POST.style.transform = "translateY(100vh)";
    setTimeout(() => {
        MODAL_POST.style.display = "none";
        MAIN.style.display = "block";
    }, 300);
};

// Utilidades para manejar notas en localStorage
function getNotes() {
  return JSON.parse(localStorage.getItem('notes') || '[]');
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// Renderizar notas en la interfaz
function renderNotes() {
  const notes = getNotes();
  const main = document.getElementById('main');
  main.innerHTML = '';
  notes.forEach(note => {
    const card = document.createElement('div');
    card.className = 'card-wide mdl-card';
    card.innerHTML = `
      <div class="mdl-card__title">
        <h2 class="mdl-card__title-text">${note.title}</h2>
      </div>
      <div class="mdl-card__supporting-text">
        ${note.description}
      </div>
    `;
    main.appendChild(card);
  });
}

// Inicializar al cargar la página
window.onload = renderNotes;

window.addEventListener("load", () => {
    MAIN = document.querySelector("#main");
    MODAL_POST = document.querySelector("#modal-post-section");

    // ✅ Apuntar correctamente al botón con el ícono "+"
    BTN_UPLOAD_POST = document.querySelector("#btn-upload-post");
    BTN_UPLOAD_POST.addEventListener("click", showpostmodal);

    // ✅ Cerrar el modal al hacer clic en "Cancelar"
    BTN_CLOSE_POST = document.querySelector("#btn-post-cancel");
    BTN_CLOSE_POST.addEventListener("click", hidepostmodal);

    // ✅ Asignar el evento al botón de guardar nota SOLO cuando el DOM está listo
    const BTN_POST_SUBMIT = document.getElementById('btn-post-submit');
    if (BTN_POST_SUBMIT) {
        BTN_POST_SUBMIT.onclick = (e) => {
            e.preventDefault();
            const title = document.getElementById('title').value.trim();
            const description = document.getElementById('description').value.trim();
            if (title && description) {
                const notes = getNotes();
                notes.push({ title, description });
                saveNotes(notes);
                renderNotes();
                hidepostmodal();
                document.getElementById('title').value = '';
                document.getElementById('description').value = '';
            }
        };
    }

    if(navigator.serviceWorker) {
        const res = navigator.serviceWorker.register("../../sw.js");
        if (res) {
            console.log("Service Worker registrado correctamente");
        }
    }
});