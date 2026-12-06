let formRegistro = document.getElementById("formRegistro");
let mensajeRegistro = document.getElementById("mensajeRegistro");

if (formRegistro != null) {
  formRegistro.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim().toLowerCase();
    let password = document.getElementById("password").value.trim();
    let confirmar = document.getElementById("confirmar").value.trim();

    if (password != confirmar) {
      mensajeRegistro.textContent = "Las contraseñas no coinciden.";
      return;
    }

    let textoUsuarios = localStorage.getItem("pawfinderUsuarios");
    let usuarios = [];

    if (textoUsuarios != null) {
      usuarios = JSON.parse(textoUsuarios);
    }

    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].correo == correo) {
        mensajeRegistro.textContent = "Este correo ya está registrado.";
        return;
      }
    }

    let nuevoUsuario = {
      nombre: nombre,
      correo: correo,
      password: password,
      rol: "usuario"
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("pawfinderUsuarios", JSON.stringify(usuarios));

    sessionStorage.setItem("usuarioActivo", nombre);
    sessionStorage.setItem("rolActivo", "usuario");
    window.location.href = "adoptar.html";
  });
}

let formAliado = document.getElementById("formAliado");
let mensajeAliado = document.getElementById("mensajeAliado");

if (formAliado != null) {
  formAliado.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombreOrg = document.getElementById("nombreOrg").value.trim();
    let correoOrg = document.getElementById("correoOrg").value.trim().toLowerCase();
    let passwordOrg = document.getElementById("passwordOrg").value.trim();

    let textoUsuarios = localStorage.getItem("pawfinderUsuarios");
    let usuarios = [];

    if (textoUsuarios != null) {
      usuarios = JSON.parse(textoUsuarios);
    }

    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].correo == correoOrg) {
        mensajeAliado.textContent = "Este correo ya está registrado.";
        return;
      }
    }

    let nuevoAliado = {
      nombre: nombreOrg,
      correo: correoOrg,
      password: passwordOrg,
      rol: "aliado"
    };

    usuarios.push(nuevoAliado);
    localStorage.setItem("pawfinderUsuarios", JSON.stringify(usuarios));

    sessionStorage.setItem("usuarioActivo", nombreOrg);
    sessionStorage.setItem("rolActivo", "aliado");
    window.location.href = "admin.html";
  });
}