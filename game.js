let puntos = 0;

function alimentar() {
  puntos++;
  document.getElementById("mensaje").textContent =
    "Huevito feliz 💕 (" + puntos + "/5)";

  if (puntos >= 5) {
    document.getElementById("mensaje").textContent =
      "¡Ya puedes romper el huevito! 🥚✨";
    document.getElementById("btnRomper").disabled = false;
  }
}

function romperHuevo() {
  const huevo = document.getElementById("huevo");

  huevo.classList.add("romper", "rompiendose");

  setTimeout(() => {
    huevo.classList.add("desaparecer");
  }, 1000);

  setTimeout(() => {
    document.getElementById("juego").style.display = "none";
    document.getElementById("videoInvitacion").style.display = "block";

    document.getElementById("video").play();
  }, 1800);
}
