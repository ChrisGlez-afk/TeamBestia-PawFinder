let linkAdmin = document.getElementById("linkAdmin");
let btnSesion = document.getElementById("btnSesion");
let nombreUsuarioSesion = document.getElementById("nombreUsuarioSesion");

let usuario = sessionStorage.getItem("usuarioActivo");
let rol = sessionStorage.getItem("rolActivo");

if (linkAdmin != null) {
  if (rol == "admin") {
    linkAdmin.hidden = false;
    linkAdmin.textContent = "Admin";
  } else if (rol == "aliado") {
    linkAdmin.hidden = false;
    linkAdmin.textContent = "Refugio";
  } else {
    linkAdmin.hidden = true;
  }
}

if (btnSesion != null) {
  if (usuario != null) {
    btnSesion.textContent = "Cerrar sesión";
    btnSesion.href = "#";
    btnSesion.classList.remove("btn-login");
    btnSesion.classList.add("btn-cerrar");

    if (nombreUsuarioSesion != null) {
      nombreUsuarioSesion.textContent = usuario;
    }

    btnSesion.addEventListener("click", function (e) {
      e.preventDefault();
      sessionStorage.removeItem("usuarioActivo");
      sessionStorage.removeItem("rolActivo");
      window.location.href = "login.html";
    });
  } else {
    btnSesion.textContent = "Ingresar";
    btnSesion.href = "login.html";
    btnSesion.classList.remove("btn-cerrar");
    btnSesion.classList.add("btn-login");

    if (nombreUsuarioSesion != null) {
      nombreUsuarioSesion.textContent = "";
    }
  }
}