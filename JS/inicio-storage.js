let textoMascotasInicio = localStorage.getItem("pawfinderMascotas");
let totalMascotasPublicadas = 0;

if (textoMascotasInicio != null) {
  let listaMascotasInicio = JSON.parse(textoMascotasInicio);

  for (let i = 0; i < listaMascotasInicio.length; i++) {
    if (listaMascotasInicio[i].estado == "publicada" || listaMascotasInicio[i].estado == null) {
      totalMascotasPublicadas++;
    }
  }
}

let textoSolicitudesInicio = localStorage.getItem("pawfinderSolicitudes");
let totalSolicitudesGuardadas = 0;

if (textoSolicitudesInicio != null) {
  let listaSolicitudesInicio = JSON.parse(textoSolicitudesInicio);

  for (let i = 0; i < listaSolicitudesInicio.length; i++) {
    if (listaSolicitudesInicio[i] != null) {
      totalSolicitudesGuardadas++;
    }
  }
}

let elMascotasStorage = document.getElementById("contadorStorageMascotas");
let elSolicitudesStorage = document.getElementById("contadorStorageSolicitudes");

if (elMascotasStorage != null) {
  elMascotasStorage.textContent = totalMascotasPublicadas + " mascotas";
}

if (elSolicitudesStorage != null) {
  elSolicitudesStorage.textContent = totalSolicitudesGuardadas + " solicitudes";
}