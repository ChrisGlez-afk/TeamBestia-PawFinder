let rolActual = sessionStorage.getItem("rolActivo");

if (rolActual != "admin" && rolActual != "aliado") {
  alert("Acceso restringido. Inicia sesión como administrador o refugio aliado.");
  window.location.href = "login.html";
}

let llaveGatos = "live_iMlBdUKRtYwNpi3oey2uboZ6lV0sxHiOaR7PZMsgW96mIfCGJicNsUo8wawWG5SO";

let contenedorAdmin = document.getElementById("listaAdmin");
let mensajeAdmin = document.getElementById("estadoAdmin");
let btnImportar = document.getElementById("btnImportar");
let btnLimpiar = document.getElementById("btnLimpiarTodo");

if (rolActual == "aliado") {
  btnLimpiar.hidden = true;
  mensajeAdmin.textContent = "Modo Refugio Aliado: importa mascotas y espera a que el Administrador las publique.";
}

function sacarRaza(url) {
  let partes = url.split("/");
  let raza = partes[4].replace("-", " ");
  return raza.charAt(0).toUpperCase() + raza.slice(1);
}

function mostrarAdmin() {
  let textoMascotas = localStorage.getItem("pawfinderMascotas");
  let mascotas = [];

  if (textoMascotas != null) {
    mascotas = JSON.parse(textoMascotas);
  }

  let html = "";

  for (let i = 0; i < mascotas.length; i++) {
    let m = mascotas[i];
    let colorBadge = "bg-warning text-dark";
    let textoBadge = "Pendiente";
    let textoBoton = "Publicar";

    if (m.estado == "publicada") {
      colorBadge = "bg-success";
      textoBadge = "Publicada";
      textoBoton = "Ocultar";
    }

    let botonPublicar = "";
    if (rolActual == "admin") {
      botonPublicar = '<button class="btn btn-sm btn-outline-success" type="button" onclick="cambiarEstado(\'' + m.id + '\')">' + textoBoton + '</button>';
    }

    html += `
      <div class="col">
        <article class="card card-mascota h-100">
          <div class="card-foto fondo-amarillo">
            <img src="${m.foto}" alt="${m.raza}">
          </div>
          <div class="card-body">
            <h3 class="mascota-nombre">${m.nombre}</h3>
            <p class="mascota-raza">${m.raza}</p>
            <p class="small">${m.detalles.join(" · ")}</p>
            <span class="badge ${colorBadge}">${textoBadge}</span>
          </div>
          <div class="px-3 pb-3 d-flex gap-2 align-items-center">
            ${botonPublicar}
            <button class="btn btn-sm btn-outline-danger" type="button" onclick="eliminarMascota('${m.id}')">
              Eliminar
            </button>
          </div>
        </article>
      </div>
    `;
  }

  contenedorAdmin.innerHTML = html;
}

function cambiarEstado(id) {
  let textoMascotas = localStorage.getItem("pawfinderMascotas");
  let mascotas = JSON.parse(textoMascotas);

  for (let i = 0; i < mascotas.length; i++) {
    if (mascotas[i].id == id) {
      if (mascotas[i].estado == "publicada") {
        mascotas[i].estado = "pendiente";
      } else {
        mascotas[i].estado = "publicada";
      }
      break;
    }
  }

  localStorage.setItem("pawfinderMascotas", JSON.stringify(mascotas));
  mostrarAdmin();
}

function eliminarMascota(id) {
  let textoMascotas = localStorage.getItem("pawfinderMascotas");
  let mascotas = JSON.parse(textoMascotas);

  for (let i = 0; i < mascotas.length; i++) {
    if (mascotas[i].id == id) {
      mascotas.splice(i, 1);
      break;
    }
  }

  localStorage.setItem("pawfinderMascotas", JSON.stringify(mascotas));
  mostrarAdmin();
}

async function importarMascotas() {
  mensajeAdmin.textContent = "Cargando perros y gatos desde las APIs...";
  btnImportar.disabled = true;

  let textoMascotas = localStorage.getItem("pawfinderMascotas");
  let mascotas = [];

  if (textoMascotas != null) {
    mascotas = JSON.parse(textoMascotas);
  }

  let resPerros = await fetch("https://dog.ceo/api/breeds/image/random/6");
  let datosPerros = await resPerros.json();

  for (let i = 0; i < datosPerros.message.length; i++) {
    let foto = datosPerros.message[i];
    let raza = sacarRaza(foto);
    let numero = mascotas.length + 1;

    mascotas.push({
      id: "perro-" + numero + "-" + i,
      nombre: "Perro #" + numero,
      especie: "perro",
      raza: raza,
      foto: foto,
      detalles: ["Raza: " + raza, "Dog CEO"],
      estado: "pendiente"
    });
  }

  let resGatos = await fetch("https://api.thecatapi.com/v1/images/search?limit=6&has_breeds=1", {
    headers: { "x-api-key": llaveGatos }
  });
  let datosGatos = await resGatos.json();

  for (let i = 0; i < datosGatos.length; i++) {
    let gato = datosGatos[i];
    let raza = "Gato Mestizo";
    let detalles = ["TheCatAPI"];

    if (gato.breeds != null && gato.breeds.length > 0) {
      let info = gato.breeds[0];
      raza = info.name;
      detalles = [
        "Temperamento: " + info.temperament,
        "Origen: " + info.origin
      ];
    }

    let numero = mascotas.length + 1;

    mascotas.push({
      id: "gato-" + numero + "-" + i,
      nombre: "Gato #" + numero,
      especie: "gato",
      raza: raza,
      foto: gato.url,
      detalles: detalles,
      estado: "pendiente"
    });
  }

  localStorage.setItem("pawfinderMascotas", JSON.stringify(mascotas));
  mostrarAdmin();

  if (rolActual == "admin") {
    mensajeAdmin.textContent = "Mascotas importadas. Dale en Publicar para mostrarlas en Adoptar.";
  } else {
    mensajeAdmin.textContent = "Mascotas enviadas a revisión. El Administrador debe aprobarlas.";
  }

  btnImportar.disabled = false;
}

btnImportar.addEventListener("click", importarMascotas);

btnLimpiar.addEventListener("click", function () {
  localStorage.setItem("pawfinderMascotas", JSON.stringify([]));
  mostrarAdmin();
  mensajeAdmin.textContent = "Catálogo vaciado.";
});

mostrarAdmin();