// script.js

function mostrarMensaje() {
  alert("Bienvenido a la NASA ");
}


// Crear estrellas dinámicas
for (let i = 0; i < 80; i++) {

  const star = document.createElement("div");

  star.style.position = "fixed";
  star.style.width = "2px";
  star.style.height = "2px";
  star.style.background = "white";
  star.style.borderRadius = "50%";

  star.style.top = Math.random() * window.innerHeight + "px";
  star.style.left = Math.random() * window.innerWidth + "px";

  star.style.opacity = Math.random();
  star.style.zIndex = "-1";

  document.body.appendChild(star);
}
