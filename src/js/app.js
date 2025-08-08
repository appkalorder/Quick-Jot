//DECLARACION DE VARIABLES GLOBALES
let MAIN;
let MODAL_POST;
let BTN_UPLOAD_POST;
let BTN_CLOSE_POST;
let deferredPrompt;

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

// Evento para capturar el banner de instalación
window.addEventListener("beforeinstallprompt", (event) => {
    console.log("Evento por defecto anulado");
    event.preventDefault();
    deferredPrompt = event;
});

// CUANDO SE CARGA EL DOM
window.addEventListener("load", async () => {
    MAIN = document.querySelector("#main");
    MODAL_POST = document.querySelector("#modal-post-section");

    BTN_UPLOAD_POST = document.querySelector("#btn-upload-post");
    BTN_UPLOAD_POST.addEventListener("click", showpostmodal);

    BTN_CLOSE_POST = document.querySelector("#btn-post-cancel");
    BTN_CLOSE_POST.addEventListener("click", hidepostmodal);

    // Evento para guardar la nota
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

    renderNotes();

    // Notificaciones y Service Worker
    const permission = await Notification.requestPermission();

    if(navigator.serviceWorker) {
        const res = await navigator.serviceWorker.register("../../sw.js");
        console.log(res);
        if (res && permission === "granted") { // Solo si el usuario aceptó
            const ready = await navigator.serviceWorker.ready;
            ready.showNotification("ESPE NOTES", {
                body: "La aplicación se ha instalado correctamente",
                icon: "../../src/img/icons/icon-144x144.png",
                vibrate: [100, 50, 100],
            });
        }
    }

    // Botón de instalación (debes tener un botón con id="banner-install" en tu HTML)
    const installButton = document.querySelector("#banner-install");
    if (installButton) {
        installButton.addEventListener("click", () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('Usuario aceptó la instalación de la app');
                    } else {
                        console.log('Usuario rechazó la instalación de la app');
                    }
                    deferredPrompt = null;
                });
            }
        });
    }
});