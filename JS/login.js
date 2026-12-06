let formLogin = document.getElementById("formLogin");
let mensajeLogin = document.getElementById("mensajeLogin");

formLogin.addEventListener("submit", function (e) {
  e.preventDefault();

  let correo = document.getElementById("correo").value.trim().toLowerCase();
  let password = document.getElementById("password").value.trim();

  if (correo == "admin" && password == "admin") {
    sessionStorage.setItem("usuarioActivo", "Admin");
    sessionStorage.setItem("rolActivo", "admin");
    window.location.href = "admin.html";
    return;
  }

  let textoUsuarios = localStorage.getItem("pawfinderUsuarios");
  let usuarios = [];

  if (textoUsuarios != null) {
    usuarios = JSON.parse(textoUsuarios);
  }

  let encontrado = null;

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].correo == correo && usuarios[i].password == password) {
      encontrado = usuarios[i];
      break;
    }
  }

  if (encontrado != null) {
    sessionStorage.setItem("usuarioActivo", encontrado.nombre);
    sessionStorage.setItem("rolActivo", encontrado.rol);

    if (encontrado.rol == "aliado") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "adoptar.html";
    }
  } else {
    mensajeLogin.textContent = "Usuario o contraseña incorrectos.";
  }
});