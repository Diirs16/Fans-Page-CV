(function () {
  // Archivo de animaciones avanzadas.
  // Dibuja particulas en canvas y agrega inclinacion 3D a las tarjetas.
  const canvas = document.querySelector("#tech-background");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let particles = [];
  let animationFrame = null;

  function resizeCanvas() {
    // Ajusta el canvas al tamano visible de la ventana.
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    // Crea puntos con posiciones y velocidades aleatorias.
    const amount = Math.min(70, Math.floor(window.innerWidth / 18));

    particles = Array.from({ length: amount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 2 + 1
    }));
  }

  function drawParticles() {
    // Dibuja particulas y lineas entre puntos cercanos en cada fotograma.
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) {
        particle.vx *= -1;
      }

      if (particle.y < 0 || particle.y > canvas.height) {
        particle.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(73, 162, 167, 0.5)";
      ctx.fill();

      for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
        const nextParticle = particles[nextIndex];
        const distance = Math.hypot(particle.x - nextParticle.x, particle.y - nextParticle.y);

        if (distance < 130) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(nextParticle.x, nextParticle.y);
          ctx.strokeStyle = `rgba(218, 90, 42, ${0.14 - distance / 1000})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    animationFrame = requestAnimationFrame(drawParticles);
  }

  function startParticles() {
    // Respeta la configuracion del usuario si prefiere menos movimiento.
    if (reduceMotion) {
      return;
    }

    resizeCanvas();
    createParticles();
    drawParticles();
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    resizeCanvas();
    createParticles();
    drawParticles();
  });

  startParticles();

  const tiltCards = document.querySelectorAll(".hero-card, .highlight-card, .timeline article, .social-link");

  tiltCards.forEach((card) => {
    // Inclina la tarjeta segun la posicion del mouse para un efecto 3D.
    card.classList.add("tilt-card");

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;

      card.style.setProperty("--shine-x", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--shine-y", `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  const heroCard = document.querySelector(".hero-card");
  const badge = document.createElement("span");
  // Insignia visual para evidenciar que JavaScript esta activo.
  badge.className = "floating-badge";
  badge.textContent = "JS activo";
  heroCard.appendChild(badge);
})();
