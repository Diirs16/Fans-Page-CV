(function () {
// Archivo de interacciones generales.
// Controla escritura animada, tema, scroll, habilidades y luz del cursor.
const roleElement = document.querySelector("#titulo-profesional");
const originalRole = roleElement.textContent;

function escribirTexto(elemento, texto, velocidad = 38) {
  // Muestra el texto letra por letra para dar un efecto mas dinamico al hero.
  elemento.textContent = "";
  let posicion = 0;

  const escritura = setInterval(() => {
    elemento.textContent += texto.charAt(posicion);
    posicion += 1;

    if (posicion >= texto.length) {
      clearInterval(escritura);
    }
  }, velocidad);
}

escribirTexto(roleElement, originalRole);

const skillsList = document.querySelector("#skills-list");

function resaltarHabilidad(chip) {
  // Activa o desactiva el color destacado de una habilidad.
  chip.classList.toggle("is-selected");
}

document.querySelectorAll(".skill-chip").forEach((chip) => {
  chip.tabIndex = 0;
  chip.setAttribute("role", "button");
  chip.setAttribute("aria-label", `Resaltar habilidad ${chip.textContent}`);
});

skillsList.addEventListener("click", (event) => {
  if (event.target.classList.contains("skill-chip")) {
    resaltarHabilidad(event.target);
  }
});

skillsList.addEventListener("keydown", (event) => {
  const esTeclaActiva = event.key === "Enter" || event.key === " ";

  if (event.target.classList.contains("skill-chip") && esTeclaActiva) {
    event.preventDefault();
    resaltarHabilidad(event.target);
  }
});

const revealTargets = [
  ...document.querySelectorAll(".panel"),
  ...document.querySelectorAll(".skill-chip"),
  ...document.querySelectorAll(".highlight-card"),
  ...document.querySelectorAll(".social-link")
];

revealTargets.forEach((elemento, index) => {
  elemento.classList.add("reveal");
  elemento.classList.add(`reveal-stagger-${(index % 3) + 1}`);
});

const observer = new IntersectionObserver(
  // Muestra las secciones con una animacion cuando entran en pantalla.
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18
  }
);

revealTargets.forEach((elemento) => observer.observe(elemento));

const scrollProgress = document.querySelector("#scroll-progress");

function actualizarProgresoScroll() {
  // Calcula cuanto se ha recorrido de la pagina y actualiza la barra superior.
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  scrollProgress.style.setProperty("--progress", `${progress}%`);
}

window.addEventListener("scroll", actualizarProgresoScroll);
actualizarProgresoScroll();

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");

function aplicarTema(theme) {
  // Cambia el tema visual y guarda la preferencia en el navegador.
  document.body.classList.toggle("dark-theme", theme === "dark");
  themeIcon.textContent = theme === "dark" ? "Luna" : "Sol";
  localStorage.setItem("portfolio-theme", theme);
}

aplicarTema(savedTheme || "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  aplicarTema(nextTheme);
});

const navLinks = [...document.querySelectorAll(".top-link")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function actualizarEnlaceActivo() {
  // Resalta en el menu la seccion que el usuario esta viendo.
  let current = null;

  sections.forEach((section) => {
    if (section.offsetTop <= window.scrollY + 140) {
      current = section;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", current && link.getAttribute("href") === `#${current.id}`);
  });
}

window.addEventListener("scroll", actualizarEnlaceActivo);
actualizarEnlaceActivo();

const cursorLight = document.querySelector("#cursor-light");

window.addEventListener("pointermove", (event) => {
  // Mueve una luz suave con la posicion del cursor.
  cursorLight.style.left = `${event.clientX}px`;
  cursorLight.style.top = `${event.clientY}px`;
  cursorLight.style.opacity = "1";
});

window.addEventListener("pointerleave", () => {
  cursorLight.style.opacity = "0";
});
})();
