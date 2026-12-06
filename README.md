<div align="center">

# PawFinder: Plataforma de Adopción de Mascotas

Plataforma web para centralizar y facilitar la adopción de mascotas de refugios locales, optimizando su visibilidad y proceso de reubicación.

[![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)](#)
[![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)](#)
[![Figma](https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white)](#)

</div>

---

## Descripción del Proyecto

PawFinder es el proyecto final para la materia de Desarrollo de Aplicaciones Web. Su objetivo es mitigar la saturación de refugios de animales en la región mediante una plataforma web que unifica la oferta de adopción, conectando a los refugios con adoptantes potenciales.

## Equipo de Desarrollo (TeamBestia)

*   **Christian Alexis González Ayala:** Coordinador y gestor del repositorio.
*   **Víctor Javier Romo Castro:** Diseñador UX/UI.
*   **Christopher Williams Ponce:** Desarrollador Front-End 1 (Vistas públicas de acceso).
*   **Diego Armando Araujo García:** Desarrollador Front-End 2 (Vistas internas y módulos).

## Instrucciones de Ejecución Local

Para visualizar el prototipo Front-End de manera local:

1.  Clonar el repositorio: `git clone https://github.com/TU-USUARIO/TeamBestia-PawFinder.git`
2.  Navegar al directorio del proyecto: `cd TeamBestia-PawFinder`
3.  Abrir el archivo `index.html` en un navegador web o ejecutar mediante un servidor local (ej. Live Server).

**Credenciales de Demostración:**
*   Usuario: demo@pawfinder.com
*   Contraseña: password123

## Mapa de Navegación

<pre>
[Inicio] ---> [Login] ---> [Dashboard Refugio]
   |            |
   |            +--------> [Registro]
   |
   +--------> [Catálogo de Adopción] ---> [Detalle de Mascota]
</pre>

## Matriz de Trazabilidad

La matriz vincula cada requisito con las páginas, scripts o documentos que lo evidencian. El estado describe el alcance actual del prototipo, no una garantía de operación en producción.

```mermaid
flowchart LR
  subgraph RF["Requisitos funcionales"]
    RF01["RF-01 · Mostrar mascotas disponibles"]
    RF02["RF-02 · Buscar y filtrar por texto, especie y raza"]
    RF03["RF-03 · Crear cuenta de adoptante y validar datos"]
    RF04["RF-04 · Registrar refugios y veterinarias como aliados"]
    RF05["RF-05 · Iniciar/cerrar sesión y distinguir roles"]
    RF06["RF-06 · Importar mascotas al catálogo"]
    RF07["RF-07 · Revisar y administrar publicaciones"]
    RF08["RF-08 · Solicitar adopción con sesión de adoptante"]
    RF09["RF-09 · Presentar el proyecto y orientar la navegación"]
  end

  subgraph RNF["Requisitos no funcionales"]
    RNF01["RNF-01 · Adaptar la interfaz a distintos tamaños de pantalla"]
    RNF02["RNF-02 · Informar el carácter académico y las limitaciones del prototipo"]
  end

  subgraph EVID["Implementación / evidencia"]
    E01["adoptar.html · JS/adoptar.js · APIs Dog CEO y TheCatAPI"]
    E02["adoptar.html · JS/adoptar.js"]
    E03["registro.html · JS/registro.js"]
    E04["registroAliados.html · JS/registro.js"]
    E05["login.html · JS/login.js · JS/sesion.js · JS/admin.js"]
    E06["admin.html · JS/admin.js · localStorage"]
    E07["admin.html · JS/admin.js"]
    E08["JS/adoptar.js · sessionStorage"]
    E09["index.html"]
    E10["CSS/estilo.css · CSS/formularios.css · Bootstrap"]
    E11["PRIVACY · SECURITY.md · TERMS.md"]
  end

  subgraph EST["Estado"]
    S01(["Implementado en el prototipo"])
    S02(["Implementado en el prototipo"])
    S03(["Implementado en el prototipo"])
    S04(["Implementado en el prototipo"])
    S05(["Implementado en el prototipo"])
    S06(["Implementado en el prototipo"])
    S07(["Implementado en el prototipo"])
    S08(["Parcial · solo muestra confirmación; no persiste ni envía solicitudes"])
    S09(["Implementado en el prototipo"])
    S10(["Implementado"])
    S11(["Documentado · no sustituye controles técnicos"])
  end

  RF01 --> E01 --> S01
  RF02 --> E02 --> S02
  RF03 --> E03 --> S03
  RF04 --> E04 --> S04
  RF05 --> E05 --> S05
  RF06 --> E06 --> S06
  RF07 --> E07 --> S07
  RF08 --> E08 --> S08
  RF09 --> E09 --> S09
  RNF01 --> E10 --> S10
  RNF02 --> E11 --> S11

  classDef implemented fill:#e6f4ea,stroke:#27864a,color:#163d24
  classDef partial fill:#fff3cd,stroke:#c58b00,color:#604400
  classDef documented fill:#e8eef7,stroke:#5274a5,color:#20334f
  class S01,S02,S03,S04,S05,S06,S07,S09,S10 implemented
  class S08 partial
  class S11 documented
```

<hr>

<h2 id="evidencias"> Evidencias de Diseño Responsivo</h2>

<p>El diseño del prototipo fue estructurado bajo el principio <em>Mobile First</em>, garantizando la accesibilidad en cualquier dispositivo.</p>



<div align="center">
  <img width="1900" height="875" alt="{41F4CDD7-3607-41E3-B8C6-EDE6E3E23344}" src="https://github.com/user-attachments/assets/8825fda6-e44c-453d-a496-87fc1681b589" />
" alt="Vista Móvil - Inicio" width="250"/>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img width="1896" height="886" alt="{854F4111-A90F-428D-9D1E-20E644E15B65}" src="https://github.com/user-attachments/assets/9e40989f-4d32-4268-9e2e-7a68bd150f5d" />
" alt="Vista Móvil - Catálogo" width="250"/>
</div>

<hr>

<h2 id="ia"> Declaración de Uso de IA</h2>

<p>
  Se emplearon modelos de lenguaje grandes (LLMs) estrictamente como herramientas de apoyo para iterar la estructura de la documentación, afinar la justificación del problema y resolver dudas puntuales de sintaxis en CSS/JS. Todo el código final fue revisado, adaptado y es completamente comprendido por los desarrolladores responsables.
</p>
