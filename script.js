

/* ---- ESTRELAS ---- */
const starsContainer = document.getElementById("stars");

for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 2 + "s";
  starsContainer.appendChild(star);
}

/* ---- REVEAL SCROLL ---- */
const reveals = document.querySelectorAll(".reveal");

function checkReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach(reveal => {
    const boxTop = reveal.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      reveal.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkReveal);
checkReveal();

/* ---- FORMULÁRIO ---- */
const form = document.getElementById("leadForm");
const success = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  setTimeout(() => {
    success.style.display = "block";
    form.reset();

    window.scrollTo({
      top: success.offsetTop - 80,
      behavior: "smooth"
    });
  }, 600);

  function spawnParticle() {
  const p = document.createElement("div");
  p.classList.add("particle");

  p.style.left = Math.random() * 100 + "vw";
  p.style.top = "100vh";
  p.style.animationDuration = 6 + Math.random() * 6 + "s";

  document.body.appendChild(p);

  setTimeout(() => p.remove(), 12000);
}

setInterval(spawnParticle, 250);

});
