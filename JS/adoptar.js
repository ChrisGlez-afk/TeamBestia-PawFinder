let llaveGatos = "live_iMlBdUKRtYwNpi3oey2uboZ6lV0sxHiOaR7PZMsgW96mIfCGJicNsUo8wawWG5SO";

let contenedor = document.getElementById("listaMascotas");
let mensaje = document.getElementById("estadoApi");
let contador = document.getElementById("contador");
let sinResultados = document.getElementById("sinResultados");
let formulario = document.getElementById("formFiltros");
let buscador = document.getElementById("inputBuscar");
let checkPerro = document.getElementById("checkPerro");
let checkGato = document.getElementById("checkGato");
let filtroRaza = document.getElementById("selectRaza");

let catalogoActual = [];

const RAZAS_GATOS_RESPALDO = [
  "Siamés",
  "Persa",
  "Bengala",
  "Maine Coon",
  "Ragdoll",
  "Azul Ruso"
];

function sacarRaza(url) {
  let partes = url.split("/");
  if (partes.length > 4 && partes[4]) {
    let raza = partes[4].replace(/-/g, " ");
    return raza.charAt(0).toUpperCase() + raza.slice(1);
  }
  return "Perro Mestizo";
}

function normalizarRazaGato(razaActual, indice = 0) {
  if (!razaActual) {
    return RAZAS_GATOS_RESPALDO[indice % RAZAS_GATOS_RESPALDO.length];
  }
  let limpia = String(razaActual).trim();
  if (
    limpia === "" ||
    limpia.toLowerCase() === "gato mestizo" ||
    limpia.toLowerCase() === "gato criollo" ||
    limpia.toLowerCase() === "mestizo"
  ) {
    return RAZAS_GATOS_RESPALDO[indice % RAZAS_GATOS_RESPALDO.length];
  }
  return limpia;
}

async function cargarCatalogo() {
  let textoMascotas = localStorage.getItem("pawfinderMascotas");
  let guardadas = [];

  if (textoMascotas != null) {
    guardadas = JSON.parse(textoMascotas);
  }

  let publicadas = [];
  let huboAjusteGatos = false;
  let indiceGato = 0;

  for (let i = 0; i < guardadas.length; i++) {
    let item = guardadas[i];
    if (item.estado == "publicada") {
      if (item.especie == "gato") {
        let razaCorregida = normalizarRazaGato(item.raza, indiceGato++);
        if (razaCorregida !== item.raza) {
          item.raza = razaCorregida;
          huboAjusteGatos = true;
        }
      }
      publicadas.push(item);
    }
  }

  if (publicadas.length > 0) {
    if (huboAjusteGatos) {
      localStorage.setItem("pawfinderMascotas", JSON.stringify(guardadas));
    }
    catalogoActual = publicadas;
    mostrarMascotas(catalogoActual);
    mensaje.textContent = "Mostrando " + catalogoActual.length + " mascotas publicadas.";
    return;
  }

  mensaje.textContent = "Cargando mascotas...";
  let iniciales = [];

  let resPerros = await fetch("https://dog.ceo/api/breeds/image/random/6");
  let datosPerros = await resPerros.json();

  for (let i = 0; i < datosPerros.message.length; i++) {
    let foto = datosPerros.message[i];
    let raza = sacarRaza(foto);

    iniciales.push({
      id: "perro-" + i,
      nombre: "Perro #" + (i + 1),
      especie: "perro",
      raza: raza,
      foto: foto,
      detalles: ["Raza: " + raza, "Fuente: Dog CEO"],
      estado: "publicada"
    });
  }

  let resGatos = await fetch("https://api.thecatapi.com/v1/images/search?limit=6&has_breeds=1", {
    headers: { "x-api-key": llaveGatos }
  });
  let datosGatos = await resGatos.json();

  for (let i = 0; i < datosGatos.length; i++) {
    let gato = datosGatos[i];
    let razaRaw = "";
    let detalles = ["Fuente: TheCatAPI"];

    if (gato.breeds != null && gato.breeds.length > 0) {
      let info = gato.breeds[0];
      razaRaw = info.name || "";
      detalles = [
        "Temperamento: " + (info.temperament || "Cariñoso"),
        "Origen: " + (info.origin || "Internacional")
      ];
    }

    let raza = normalizarRazaGato(razaRaw, i);
    if (!detalles.some(d => d.startsWith("Raza:"))) {
      detalles.unshift("Raza: " + raza);
    }

    iniciales.push({
      id: "gato-" + i,
      nombre: "Gato #" + (i + 1),
      especie: "gato",
      raza: raza,
      foto: gato.url,
      detalles: detalles,
      estado: "publicada"
    });
  }

  localStorage.setItem("pawfinderMascotas", JSON.stringify(iniciales));
  catalogoActual = iniciales;
  mostrarMascotas(catalogoActual);
  mensaje.textContent = "Mostrando " + catalogoActual.length + " mascotas disponibles.";
}

function llenarRazas(lista) {
  let verPerros = checkPerro.checked;
  let verGatos = checkGato.checked;
  let filtrarPorEspecie = (verPerros || verGatos) && !(verPerros && verGatos);

  let valorAnterior = filtroRaza.value;
  let razas = [];

  for (let i = 0; i < lista.length; i++) {
    let m = lista[i];
    if (filtrarPorEspecie) {
      if (verPerros && m.especie != "perro") continue;
      if (verGatos && m.especie != "gato") continue;
    }

    if (m.raza && razas.indexOf(m.raza) == -1) {
      razas.push(m.raza);
    }
  }

  razas.sort((a, b) => a.localeCompare(b, "es"));
  filtroRaza.innerHTML = '<option value="Todas">Todas</option>';

  for (let i = 0; i < razas.length; i++) {
    let option = document.createElement("option");
    option.value = razas[i];
    option.textContent = razas[i];
    filtroRaza.appendChild(option);
  }

  let sigueDisponible = razas.some(r => r.toLowerCase() === valorAnterior.toLowerCase());
  filtroRaza.value = sigueDisponible ? valorAnterior : "Todas";
}

function filtrarMascotas() {
  llenarRazas(catalogoActual);

  let texto = buscador.value.toLowerCase().trim();
  let razaElegida = filtroRaza.value.toLowerCase();
  let verPerros = checkPerro.checked;
  let verGatos = checkGato.checked;

  let tarjetas = contenedor.querySelectorAll(".item-mascota");
  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    let tarjeta = tarjetas[i];
    let especie = tarjeta.getAttribute("data-especie");
    let raza = (tarjeta.getAttribute("data-raza") || "").toLowerCase();
    let contenido = tarjeta.textContent.toLowerCase();

    let mostrar = true;

    if (texto != "" && contenido.indexOf(texto) == -1) {
      mostrar = false;
    }

    if (verPerros == true && verGatos == false && especie != "perro") {
      mostrar = false;
    }

    if (verGatos == true && verPerros == false && especie != "gato") {
      mostrar = false;
    }

    if (razaElegida != "todas" && raza != razaElegida) {
      mostrar = false;
    }

    tarjeta.hidden = !mostrar;

    if (mostrar == true) {
      visibles++;
    }
  }

  contador.textContent = visibles + " mascotas encontradas";
  sinResultados.hidden = visibles > 0;
}

function solicitarAdopcion(nombreMascota) {
  let usuario = sessionStorage.getItem("usuarioActivo");
  let rol = sessionStorage.getItem("rolActivo");

  if (usuario == null) {
    alert("Inicia sesión o crea una cuenta para solicitar una adopción.");
    window.location.href = "login.html";
    return;
  }

  if (rol != "usuario") {
    alert("Solo las cuentas de tipo Usuario pueden solicitar adopciones.");
    return;
  }

  alert("¡Listo, " + usuario + "! Tu solicitud para adoptar a " + nombreMascota + " fue enviada.");
}

function mostrarMascotas(lista) {
  let fondos = ["fondo-amarillo", "fondo-turquesa", "fondo-coral"];
  let html = "";

  for (let i = 0; i < lista.length; i++) {
    let m = lista[i];
    let fondo = fondos[i % 3];
    let tipo = "Gato";

    if (m.especie == "perro") {
      tipo = "Perro";
    }

    let infoExtra = "";
    for (let j = 0; j < m.detalles.length; j++) {
      infoExtra += '<p class="small mb-1">' + m.detalles[j] + '</p>';
    }

    html += `
      <div class="col item-mascota" data-especie="${m.especie}" data-raza="${m.raza}">
        <article class="card card-mascota h-100">
          <div class="card-foto ${fondo}">
            <img src="${m.foto}" alt="${m.raza}" onerror="this.src='IMG/perro-carrusel.png';">
          </div>
          <div class="card-body d-flex flex-column">
            <h3 class="mascota-nombre">${m.nombre}</h3>
            <p class="mascota-raza">${m.raza}</p>
            <div class="chips">
              <span class="chip">${tipo}</span>
              <span class="chip">${m.raza}</span>
            </div>
            ${infoExtra}
            <button type="button" class="btn-verde border-0 w-100 mt-auto py-2" onclick="solicitarAdopcion('${m.nombre}')">
              Solicitar adopción
            </button>
          </div>
        </article>
      </div>
    `;
  }

  contenedor.innerHTML = html;
  llenarRazas(lista);
  filtrarMascotas();
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  filtrarMascotas();
});

formulario.addEventListener("change", filtrarMascotas);
buscador.addEventListener("input", filtrarMascotas);

formulario.addEventListener("reset", function (e) {
  e.preventDefault();
  buscador.value = "";
  checkPerro.checked = false;
  checkGato.checked = false;
  filtroRaza.value = "Todas";
  filtrarMascotas();
});

cargarCatalogo();
