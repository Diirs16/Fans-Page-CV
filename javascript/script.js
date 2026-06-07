// Archivo principal de datos.
// Aqui se guarda la informacion del perfil y se inserta en el HTML.
const profile = {
  name: "Daniel Santiago Jimenez Guzman",
  role: "Desarrollador/a web y creador/a de soluciones digitales",
  description:
    "Esta pagina funciona como una fan page de mi hoja de vida: muestra quien soy, que hago y como contactarme de forma rapida y visual.",
  bio:
    "Me enfoco en construir experiencias claras, funcionales y con buena presentacion. Disfruto convertir ideas en productos utiles, trabajar en equipo y aprender tecnologias que mejoren la calidad del software.",
  experience: "Estudiando y practicando desarrollo",
  mainStack: "JavaScript, TypeScript, React, Node.js",
  location: "Colombia",
  status: "Disponible para aprender y crear",
  statusDetail: "Perfil actualizado con interactividad en HTML, CSS y JavaScript.",
  skills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Responsive Design",
    "UI/UX",
    "Git & GitHub",
    "APIs",
    "Trabajo en equipo"
  ],
  highlights: [
    {
      title: "Disenio con intencion",
      text: "Creo interfaces limpias, modernas y pensadas para que la informacion importante sea facil de encontrar."
    },
    {
      title: "Codigo mantenible",
      text: "Me interesa escribir soluciones simples de entender, faciles de escalar y comodas de mantener."
    },
    {
      title: "Aprendizaje continuo",
      text: "Me adapto rapido a nuevas herramientas, retos tecnicos y contextos de proyecto diferentes."
    }
  ],
  links: [
    {
      label: "GitHub",
      value: "github.com/Diirs16",
      href: "https://github.com/Diirs16",
      icon: "github"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/Daniel-Santiago-Jimenez-Guzman-706467309",
      href: "https://www.linkedin.com/in/daniel-santiago-jimenez-guzman-706467309/",
      icon: "linkedin"
    },
    {
      label: "Gmail",
      value: "jimenezguzmandanielsnatiago@gmail.com",
      href: "jimenezguzmandanielsnatiago@gmail.com",
      icon: "gmail"
    }
  ]
};

function normalizeLink(link) {
  // Convierte el correo en un enlace mailto para que abra el cliente de email.
  if (link.icon === "gmail") {
    const email = link.value.replace(/^mailto:/i, "").trim();
    return {
      ...link,
      value: email,
      href: `mailto:${email}`
    };
  }

  return link;
}

const icons = {
  // Iconos SVG usados en los enlaces sociales.
  github: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.09 3.29 9.4 7.86 10.93.58.11.79-.25.79-.56 0-.28-.01-1.18-.02-2.14-3.2.7-3.88-1.38-3.88-1.38-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.71.08-.71 1.15.08 1.75 1.19 1.75 1.19 1.02 1.76 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.71 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.09 0 4.44-2.69 5.41-5.26 5.7.41.35.77 1.03.77 2.08 0 1.5-.01 2.71-.01 3.08 0 .31.21.68.8.56 4.56-1.53 7.85-5.84 7.85-10.93C23.5 5.66 18.35.5 12 .5Z"/>
    </svg>
  `,
  linkedin: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98ZM2.75 8.98h4.46V21H2.75V8.98ZM9.86 8.98h4.27v1.64h.06c.59-1.12 2.04-2.3 4.2-2.3 4.48 0 5.31 2.95 5.31 6.79V21h-4.45v-5.22c0-1.25-.02-2.87-1.75-2.87-1.75 0-2.02 1.37-2.02 2.78V21H9.86V8.98Z"/>
    </svg>
  `,
  gmail: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M2.4 5.4A2.4 2.4 0 0 1 4.8 3h14.4a2.4 2.4 0 0 1 2.4 2.4v13.2a2.4 2.4 0 0 1-2.4 2.4H4.8a2.4 2.4 0 0 1-2.4-2.4V5.4Zm2.1.29v12.91h2.18v-8.1L12 14.46l5.32-3.96v8.1h2.18V5.69L12 11.14 4.5 5.69Z"/>
    </svg>
  `
};

document.querySelector("#nombre").textContent = profile.name;
document.querySelector("#descripcion").textContent = profile.description;
document.querySelector("#bio").textContent = profile.bio;
document.querySelector("#anios-experiencia").textContent = profile.experience;
document.querySelector("#stack-principal").textContent = profile.mainStack;
document.querySelector("#ubicacion").textContent = profile.location;
document.querySelector("#estado-perfil").textContent = profile.status;
document.querySelector("#estado-detalle").textContent = profile.statusDetail;
document.querySelector("#titulo-profesional").textContent = profile.role;

const skillsList = document.querySelector("#skills-list");
profile.skills.forEach((skill) => {
  // Crea cada habilidad desde JavaScript para mostrar contenido dinamico.
  const chip = document.createElement("span");
  chip.className = "skill-chip";
  chip.textContent = skill;
  skillsList.appendChild(chip);
});

const highlights = document.querySelector("#highlights");
profile.highlights.forEach((item) => {
  // Crea las tarjetas de enfoque/proyectos desde los datos del perfil.
  const article = document.createElement("article");
  article.className = "highlight-card";
  article.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  `;
  highlights.appendChild(article);
});

const socialLinks = document.querySelector("#social-links");
const normalizedLinks = profile.links.map(normalizeLink);

normalizedLinks.forEach((link) => {
  // Crea los enlaces sociales y agrega sus iconos correspondientes.
  const anchor = document.createElement("a");
  anchor.className = "social-link";
  anchor.href = link.href;
  if (link.icon !== "gmail") {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }
  anchor.innerHTML = `
    <span class="social-icon">${icons[link.icon]}</span>
    <span class="social-copy">
      <strong>${link.label}</strong>
      <span>${link.value}</span>
    </span>
  `;
  socialLinks.appendChild(anchor);
});

document.querySelector("#boton-contacto").href =
  normalizedLinks.find((item) => item.icon === "gmail")?.href || "#contacto";
