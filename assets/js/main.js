/* =========================================================
   Johanne Arriaga — Portfolio interactions
   ========================================================= */

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

const root = document.documentElement;
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

/* ---------- Theme ---------- */

const themeToggle = $("#themeToggle");
const themeMeta = $('meta[name="theme-color"]');

function applyTheme(theme, persist = true) {
  root.dataset.theme = theme;
  if (persist) {
    try { localStorage.setItem("ja-theme", theme); } catch (error) { }
  }
  if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f7f3e9" : "#08090c");
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", theme === "light" ? "Activar tema oscuro" : "Activar tema claro");
    themeToggle.setAttribute("title", theme === "light" ? "Activar tema oscuro" : "Activar tema claro");
  }
}

applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);

themeToggle?.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "light" ? "dark" : "light");
});

/* ---------- Navigation ---------- */

const header = $("#siteHeader");
const siteNav = $("#siteNav");
const navToggle = $("#navToggle");
const navLinks = $$(".nav-link");
const scrollProgress = $("#scrollProgress");
const backToTop = $("#backToTop");

function closeNav() {
  if (!siteNav || !navToggle) return;
  siteNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menú");
}

navToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

navLinks.forEach((link) => link.addEventListener("click", closeNav));

document.addEventListener("click", (event) => {
  if (!siteNav?.classList.contains("is-open")) return;
  if (siteNav.contains(event.target) || navToggle?.contains(event.target)) return;
  closeNav();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 980) closeNav();
});

let scrollTicking = false;
function updateScrollUI() {
  const y = window.scrollY;
  header?.classList.toggle("is-scrolled", y > 18);
  backToTop?.classList.toggle("is-visible", y > 620);

  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min((y / max) * 100, 100) : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(updateScrollUI);
}, { passive: true });
updateScrollUI();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
});

/* ---------- Scroll spy ---------- */

const spySections = $$("main section[id]");
if ("IntersectionObserver" in window && spySections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
  spySections.forEach((section) => spy.observe(section));
}

/* ---------- Reveal on scroll ---------- */

const revealItems = $$("[data-reveal]");
if (!prefersReduced && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach((item) => {
    item.classList.add("will-reveal");
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- Count-up stats ---------- */

const counters = $$("[data-count]");
if (counters.length) {
  const animateCounter = (element) => {
    const target = Number(element.dataset.count) || 0;
    if (prefersReduced) {
      element.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 1250;
    element.textContent = "0";
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.65 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}

/* ---------- Typewriter ---------- */

const typedRole = $("#typedRole");
const roles = ["Desarrollador android", "Desarrollador Java", "Desarrollador Kotlin", "Apps de escritorio", "Impresión 3D"];

if (typedRole && !prefersReduced) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const word = roles[roleIndex];
    typedRole.textContent = word.slice(0, charIndex);

    if (!deleting) {
      charIndex += 1;
      if (charIndex > word.length) {
        deleting = true;
        window.setTimeout(type, 1600);
        return;
      }
      window.setTimeout(type, 72);
    } else {
      charIndex -= 1;
      if (charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
        window.setTimeout(type, 260);
        return;
      }
      window.setTimeout(type, 34);
    }
  };

  window.setTimeout(type, 1100);
}

/* ---------- Cursor glow ---------- */

const cursorGlow = $("#cursorGlow");
if (cursorGlow && finePointer && !prefersReduced) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  document.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursorGlow.style.opacity = "1";
  });

  document.addEventListener("pointerleave", () => {
    cursorGlow.style.opacity = "0";
  });

  const glowLoop = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    cursorGlow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(glowLoop);
  };
  requestAnimationFrame(glowLoop);
}

/* ---------- Tilt, magnetic, spotlight ---------- */

if (finePointer && !prefersReduced) {
  $$("[data-tilt]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  $$(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.1}px, ${y * 0.14}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

$$(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});

/* ---------- Project filters ---------- */

const filterButtons = $$(".filter-btn");
const projectCards = $$(".project-card");
const projectCount = $("#projectCount");
const projectsGrid = $("#projectsGrid");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    const filter = button.dataset.filter;
    let visible = 0;

    if (projectsGrid) {
      projectsGrid.classList.remove("filter-apps", "filter-sistemas", "filter-3d");
      if (filter !== "all") projectsGrid.classList.add(`filter-${filter}`);
    }

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });

    if (projectCount) projectCount.textContent = String(visible).padStart(2, "0");
  });
});

/* ---------- Project modal ---------- */

const PROJECTS = {
  listmin: {
    title: "List Min",
    category: "App Android",
    year: "2023 — presente",
    status: "Publicada en Google Play",
    summary: "Una app Android centrada en capturar, organizar y completar tareas con el mínimo de fricción posible.",
    challenge: "La mayoría de las apps de productividad añaden capas y capas de configuración. List Min explora lo contrario: una experiencia directa, rápida y enfocada en lo esencial.",
    highlights: [
      "Interfaz declarativa construida con Kotlin y Jetpack Compose.",
      "Flujo de creación, seguimiento y cierre de tareas.",
      "Publicación y mantenimiento en Google Play.",
      "Exploración de IA aplicada al flujo de productividad."
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android", "IA", "Play Store"],
    linkLabel: "Solicitar demo"
  },
  carpeta: {
    title: "Mi Carpeta JA",
    category: "App Android",
    year: "2024 — presente",
    status: "Publicada en Google Play",
    summary: "Una app de nicho para recopilar tareas y generar un PDF editable listo para compartir o imprimir.",
    challenge: "Convertir una lista de pendientes en un documento presentable, sin obligar al usuario a pasar por una computadora.",
    highlights: [
      "Captura y organización de tareas dentro de la app.",
      "Generación de un PDF editable a partir de la información capturada.",
      "Experiencia móvil construida con Kotlin y Jetpack Compose.",
      "Publicación en Google Play."
    ],
    stack: ["Kotlin", "Jetpack Compose", "PDF", "Android", "IA"],
    linkLabel: "Solicitar demo"
  },
  clubes: {
    title: "Clubes",
    category: "App móvil",
    year: "2025",
    status: "En desarrollo",
    summary: "Administración de tareas y requisitos de un club: fechas, responsables, presupuesto y exportación a PDF.",
    challenge: "Centralizar la organización de un club en una app móvil sencilla, con búsqueda, edición y documentos listos para compartir.",
    highlights: [
      "CRUD de tareas con fecha, lugar, responsable, presupuesto y descripción.",
      "Búsqueda local sobre todos los campos.",
      "Persistencia con expo-sqlite.",
      "Exportación de la lista a PDF con expo-print."
    ],
    stack: ["React Native", "Expo", "SQLite", "Expo Router", "PDF"],
    linkLabel: "Conocer el proyecto"
  },
  sscreen: {
    title: "SScreen",
    category: "Herramienta nativa",
    year: "2025",
    status: "Prototipo",
    summary: "Espejo y control de una pantalla a otra. Una herramienta de escritorio para Linux escrita en Rust.",
    challenge: "Capturar una pantalla y replicarla en otra ventana con baja latencia, incluyendo atajos globales y control remoto.",
    highlights: [
      "Captura de pantalla con xcap y soporte de display-info.",
      "Interfaz nativa con eframe / egui.",
      "Atajos globales y control con enigo.",
      "Soporte para X11 y Wayland."
    ],
    stack: ["Rust", "eframe", "xcap", "X11", "Wayland", "Linux"],
    linkLabel: "Hablar del proyecto"
  },
  biblebot: {
    title: "Bible Bot",
    category: "Automatización",
    year: "2025",
    status: "Proyecto propio",
    summary: "Estudio bíblico diario por WhatsApp: envía preguntas, recibe respuestas y gestiona la conversación.",
    challenge: "Automatizar una dinámica de estudio diario sin depender de una app adicional, usando WhatsApp como interfaz.",
    highlights: [
      "Webhook en Flask para recibir y responder mensajes.",
      "Envío programado de preguntas y validación de respuestas.",
      "Integración con Evolution API para WhatsApp.",
      "Despliegue con Docker y PostgreSQL."
    ],
    stack: ["Python", "Flask", "Docker", "Evolution API", "PostgreSQL"],
    linkLabel: "Conocer el proyecto"
  },
  granja: {
    title: "Juego Granja",
    category: "Videojuego",
    year: "2025",
    status: "En desarrollo",
    summary: "Prototipo de juego 2D de granja con estética pixel art, movimiento de personaje y tilemaps en Godot.",
    challenge: "Construir una base jugable de granja con una identidad visual propia y un pipeline de arte en pixel art.",
    highlights: [
      "Escena principal y tilemaps construidos en Godot 4.7.",
      "Movimiento de personaje con GDScript.",
      "Sprites y escenarios creados en Aseprite.",
      "Prototipo orientado a móvil."
    ],
    stack: ["Godot", "GDScript", "Pixel Art", "Aseprite"],
    linkLabel: "Seguir el proyecto"
  },
  registro: {
    title: "Base de registro #41",
    category: "Sistema de escritorio",
    year: "2021",
    status: "Proyecto académico",
    summary: "Registro de alumnos egresados de la escuela secundaria técnica #41, con base de datos SQLite e interfaz de escritorio.",
    challenge: "Digitalizar el registro de egresados con una interfaz clara y una base de datos local fácil de consultar.",
    highlights: [
      "Modelo de datos para alumnos egresados.",
      "Interfaz de escritorio construida con Java Swing.",
      "Persistencia local con SQLite.",
      "Aplicación de conceptos de arquitectura de software."
    ],
    stack: ["Java", "Swing", "SQLite", "Arquitectura de software"],
    linkLabel: "Hablar del proyecto"
  },
  lab3d: {
    title: "Diseño 3D · Ctrl + J",
    category: "Diseño & fabricación",
    year: "2023 — presente",
    status: "Estudio propio",
    summary: "Piezas funcionales, adaptadores y prototipos impresos en 3D. Del modelado CAD a la pieza física.",
    challenge: "Resolver necesidades concretas con piezas a medida, cuidando tolerancias, materiales y facilidad de fabricación.",
    highlights: [
      "Modelado de piezas en Fusion 360 y FreeCAD.",
      "Preparación de láminas y operación de impresoras FDM.",
      "Mantenimiento y modificación de equipos de impresión.",
      "Prototipado rápido de adaptadores y piezas funcionales."
    ],
    stack: ["Fusion 360", "FreeCAD", "FDM", "CAD", "Prototipado"],
    linkLabel: "Cotizar una pieza"
  }
};

const modal = $("#projectModal");
const modalHero = $("#modalHero");
const modalContent = $("#modalContent");
const modalClose = $("#modalClose");
let lastFocused = null;

function openProject(id, trigger) {
  const project = PROJECTS[id];
  if (!project || !modal || !modalHero || !modalContent) return;

  const card = trigger || $(`.project-card[data-project="${id}"]`);
  const cover = card?.querySelector(".project-cover");
  modalHero.innerHTML = "";
  if (cover) {
    const clone = cover.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    modalHero.appendChild(clone);
  }

  modalContent.innerHTML = `
    <div class="modal-meta">
      <span>${project.category}</span><span>·</span>
      <span>${project.year}</span><span>·</span>
      <span>${project.status}</span>
    </div>
    <h3 id="modalTitle">${project.title}</h3>
    <p>${project.summary}</p>
    <div class="modal-section">
      <h4>El reto</h4>
      <p>${project.challenge}</p>
    </div>
    <div class="modal-section">
      <h4>Lo que incluye</h4>
      <ul class="modal-highlights">${project.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="modal-section">
      <h4>Stack</h4>
      <ul class="tag-list">${project.stack.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="modal-actions">
      <a class="btn btn-primary" href="mailto:johannejadev@gmail.com?subject=${encodeURIComponent(`Hola Johanne — ${project.title}`)}">${project.linkLabel} <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></a>
      <button class="btn btn-ghost" type="button" data-close-modal>Cerrar</button>
    </div>
  `;

  lastFocused = trigger || document.activeElement;
  modal.inert = false;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  window.setTimeout(() => modalClose?.focus(), 40);
}

function closeProject() {
  if (!modal?.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modal.inert = true;
  document.body.style.overflow = "";
  if (lastFocused instanceof HTMLElement) lastFocused.focus();
}

projectCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProject(card.dataset.project, card);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project, card);
    }
  });
});

modalClose?.addEventListener("click", closeProject);
modal?.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-modal]")) closeProject();
});

document.addEventListener("keydown", (event) => {
  if (!modal?.classList.contains("is-open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeProject();
    return;
  }
  if (event.key !== "Tab") return;

  const focusable = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
    .filter((element) => element.offsetParent !== null);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------- Copy email & toast ---------- */

const toast = $("#toast");
let toastTimer = 0;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

async function copyEmail() {
  const email = "johannejadev@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast("Correo copiado al portapapeles");
  } catch (error) {
    const field = document.createElement("textarea");
    field.value = email;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand("copy");
      showToast("Correo copiado al portapapeles");
    } catch (fallbackError) {
      window.location.href = `mailto:${email}`;
    }
    field.remove();
  }
}

$$("[data-copy-email]").forEach((button) => {
  button.addEventListener("click", copyEmail);
});

/* ---------- Footer year ---------- */

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Close modal on page hide ---------- */

window.addEventListener("pageshow", () => {
  document.body.style.overflow = "";
});
