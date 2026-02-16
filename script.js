const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");

let intentos = 0;

// Eventos
noBtn.addEventListener("mouseover", huir);
yesBtn.addEventListener("click", respuestaSi);

function huir() {
  if (intentos < 2) {
    moverBoton();
    intentos++;
  } else if (intentos === 2) {
    convertirEnSi();
    intentos++;
  }
}

function moverBoton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function convertirEnSi() {
  noBtn.className = "yes";
  noBtn.textContent = "Sí 💘";
  noBtn.style.transform = "none";
  noBtn.removeEventListener("mouseover", huir);
  noBtn.addEventListener("click", respuestaSi);
}

function respuestaSi() {
  lanzarCorazones();
}

function lanzarCorazones() {
  const rect = card.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 35; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";

    heart.style.left = centerX + "px";
    heart.style.top = centerY + "px";
    heart.style.setProperty("--x", (Math.random() * 400 - 200) + "px");
    heart.style.setProperty("--y", (Math.random() * 400 - 200) + "px");

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1800);
  }
}