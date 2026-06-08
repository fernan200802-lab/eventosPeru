
const formulario = document.getElementById('formulario');

if(formulario){
    formulario.addEventListener('submit', (e)=>{
        alert('Formulario enviado');
    });
}



// INNICIO-BANER.
const slides = [
    {   // Puedo agragar más eventos
        imagen: "imagenes/PeruGusto.jpg",
        titulo: "Perú mucho Gusto",
        descripcion: "Diversos mundos gastronómicos y entretenimiento."

    },
    {   
        imagen: "imagenes/sinfónica.jpg",
        titulo: "Orquesta Sinfónica",
        descripcion: "Disfruta del musical amor sin barreras."
    },
    {   
        imagen: "imagenes/pachamama.avif",
        titulo: "Mes Jubilar de Cusco",
        descripcion: "La ofrenda a la Pachamama."
    }
];
// Mover el baner o slide
let indice = 0;
function cambiarSlide(direccion){

    const contenido = document.querySelector(".contenido");

    contenido.classList.add("oculto");

    setTimeout(() => {

        indice += direccion;

        if(indice < 0){
            indice = slides.length - 1;
        }

        if(indice >= slides.length){
            indice = 0;
        }

        document.getElementById("imagen").src =
            slides[indice].imagen;

        document.getElementById("titulo").textContent =
            slides[indice].titulo;

        document.getElementById("descripcion").textContent =
            slides[indice].descripcion;

        actualizarIndicadores();

        contenido.classList.remove("oculto");

    }, 500);
}

function actualizarIndicadores(){

    const indicadores =
        document.querySelectorAll(".indicadores span");

    indicadores.forEach(i =>
        i.classList.remove("activo")
    );

    indicadores[indice].classList.add("activo");
}
// MOver las imagénes con las felchas del teclado
document.addEventListener("keydown", function(event){

    if(event.key === "ArrowRight"){
        cambiarSlide(1);
    }

    if(event.key === "ArrowLeft"){
        cambiarSlide(-1);
    }

});

setInterval(() => {
    cambiarSlide(1);
}, 5000);

// Ocultar y mostrar secciones principales de la páginas (incio,Eventos, Mis eventos, Nosostro, Contacto)
function mostrarPagina(id){

    const paginas =
        document.querySelectorAll('.pagina');

    paginas.forEach(pagina => {
        pagina.classList.add('d-none');
    });

    document
        .getElementById(id)
        .classList.remove('d-none');
}


















// Registro de los Eventos-cards
// registro y cancelación



function registrarEvento(boton){

    boton.disabled = true;

    const cancelar = boton.nextElementSibling;

    cancelar.disabled = false;

    const estado = boton.parentElement.previousElementSibling;

    estado.textContent = "Registrado";

    estado.classList.remove("text-danger");
    estado.classList.add("text-success");

    // Agregar a Mis Eventos

    const card = boton.closest(".card");

    const titulo =  card.querySelector(".card-title").textContent;

    const fecha = card.querySelectorAll("p")[1].textContent;

    const lugar = card.querySelectorAll("p")[2].textContent;

    const lista = document.getElementById("listaMisEventos");

    document.getElementById("mensajeVacio")
        ?.remove();

    const nuevoEvento = document.createElement("div");

    nuevoEvento.className = "col-md-4 evento-registrado";

    nuevoEvento.setAttribute("data-evento",titulo);

    nuevoEvento.innerHTML = `
        <div class="card shadow">
            <div class="card-body">
                <h5>${titulo}</h5>
                <p>${fecha}</p>
                <p>${lugar}</p>
            </div>
        </div>`;
    lista.appendChild(nuevoEvento);
}



















































// Cancelar Registro de Eventos
function cancelarRegistro(boton){

    boton.disabled = true;

    const registrar = boton.previousElementSibling;

    registrar.disabled = false;

    const estado = boton.parentElement.previousElementSibling;

    estado.textContent = "No registrado";

    estado.classList.remove("text-success");
    estado.classList.add("text-danger");

    const card = boton.closest(".card");

    const titulo = card.querySelector(".card-title").textContent;

    const evento = document.querySelector(
        `[data-evento="${titulo}"]`
    );

    if(evento){
        evento.remove();
    }

    const lista = document.getElementById("listaMisEventos");

    if(lista.children.length === 0){

        lista.innerHTML = `
        <p id="mensajeVacio"
           class="text-center">
           Aún no tienes eventos registrados.
        </p>`;
    }
}


















































// =========================
// MODAL REGISTRO
// =========================

const btnRegistro = document.getElementById("btnRegistro");

if(btnRegistro){

    btnRegistro.addEventListener("click", ()=>{

        const modal = new bootstrap.Modal(
            document.getElementById("modalRegistro"));
        modal.show();
    });
}

// =========================
// MODAL LOGIN
// =========================

const btnSesion = document.getElementById("btnSesion");

if(btnSesion){

    btnSesion.addEventListener("click", ()=>{

        const modal = new bootstrap.Modal(
            document.getElementById("modalLogin")
        );
        modal.show();
    });
}

// =========================
// REGISTRO USUARIO
// =========================

const formRegistro = document.getElementById("formRegistro");

if(formRegistro){

    formRegistro.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Registro realizado correctamente.");
    });
}

// =========================
// LOGIN
// =========================

const formLogin = document.getElementById("formLogin");

if(formLogin){

    formLogin.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Bienvenido al sistema.");
    });
}

// =========================
// CONTACTO
// =========================

const formContacto =
document.getElementById("formContacto");

if(formContacto){

    formContacto.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Mensaje enviado correctamente.");
    });
}