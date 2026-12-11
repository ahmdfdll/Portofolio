const CONFIG = {
  profileImage: "assets/potokuw.jpeg",

  skills: [
    {
      category: "FRONTEND",
      items: [
        ["HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
        ["CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
        [
          "JavaScript",
          "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        ],
        ["Tailwind CSS", "https://tailwindcss.com/"],
      ],
    },
    {
      category: "BACKEND",
      items: [
        ["PHP", "https://www.php.net/"],
        ["Laravel", "https://laravel.com/"],
        ["Node.js", "https://nodejs.org/"],
        ["Express.js", "https://expressjs.com/"],
        ["Python", "https://www.python.org/"],
      ],
    },
    {
      category: "DATABASE",
      items: [
        ["PostgreSQL", "https://www.postgresql.org/"],
        ["MySQL", "https://www.mysql.com/"],
      ],
    },
    {
      category: "DEVELOPMENT TOOLS",
      items: [["Laragon", "https://laragon.org/"]],
    },
    {
      category: "VERSION CONTROL",
      items: [
        ["Git", "https://git-scm.com/"],
        ["GitHub", "https://github.com/"],
      ],
    },
    {
      category: "DATA ANALYSIS",
      items: [
        ["Pandas", "https://pandas.pydata.org/"],
        ["Matplotlib", "https://matplotlib.org/"],
        ["Seaborn", "https://seaborn.pydata.org/"],
      ],
    },
  ],

  // PROJECTS
  projects: [
    {
      number: "01",
      placeholder: false,
      name: "NEON SHOOTER",
      description:
        "Game arcade berbasis web dengan mekanik tembak-menembak, sistem skor, dan kontrol interaktif yang dibangun menggunakan HTML, CSS, dan JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "assets/P1.jpeg",
      github: "https://github.com/ahmdfdll/tugas-membuat-game.git",
    },
    {
      number: "02",
      placeholder: false,
      name: "TokoKita — Web Katalog Produk",
      description:
        "Website toko online yang dibuat menggunakan HTML, TailwindCSS, dan JavaScript. Project ini memiliki beberapa halaman, seperti halaman login, registrasi, dashboard, dan produk, serta dilengkapi dengan sistem autentikasi dan pengelolaan akses pengguna.",
      technologies: ["HTML", "Tailwind CSS", "JavaScript"],
      image: "assets/P2.jpeg",
      github: "https://github.com/ahmdfdll/Membuat-Website-Toko-Online.git",
    },
    {
      number: "03",
      placeholder: false,
      name: "Website Peminjaman Barang",
      description:
        "Website ujian berbasis web yang dikembangkan dengan memisahkan bagian frontend dan backend. Project ini dibuat sebagai latihan pengembangan aplikasi web, dengan penerapan pengelolaan data dan integrasi antara tampilan website dengan sistem backend.",
      technologies: [
        "HTML",
        "Tailwind CSS",
        "NodeJS",
        "ExpressJS",
        "JavaScript",
        "PostgreSQL",
      ],
      image: "assets/P3.jpeg",
      github: "https://github.com/ahmdfdll/UJIAN_FADIL_XI-RPL-A.git",
    },
  ],

  // SOCIAL MEDIA
  socials: [
    {
      name: "Instagram",
      handle: "d1lmqdd",
      url: "https://www.instagram.com/d1lmqdd/",
      icon: "instagram",
    },
    {
      name: "GitHub",
      handle: "ahmdfdll",
      url: "https://github.com/ahmdfdll",
      icon: "github",
    },
    {
      name: "Discord",
      handle: "ahmdfdll",
      url: "https://discord.com/users/1238492543843569877",
      icon: "discord",
    },
  ],
};

const ICONS = {
  arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>`,

  instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,

  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8M15 22v-3.8a3.2 3.2 0 0 0-.9-2.5c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.7 1.4 4.6 1.8 4.6 1.8a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.2 3.2 0 0 0-.9 2.5V22"/></svg>`,

  discord: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>`,
};

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function isValidUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function renderSkills() {
  const container = document.querySelector("#skill-list");
  if (!container) return;

  container.innerHTML = CONFIG.skills
    .map(
      (group) => `
    <div class="skill-group">
      <div class="skill-category">${escapeHtml(group.category)}</div>
      <div class="skill-items">
        ${group.items
          .map(
            ([name, url]) => `
          <a
            class="skill-item"
            href="${escapeHtml(url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>${escapeHtml(name)}</span>
            ${ICONS.arrowUpRight}
          </a>
        `,
          )
          .join("")}
      </div>
    </div>
  `,
    )
    .join("");
}

function buildProjectPlaceholder(number) {
  return `
    <div class="project-placeholder">
      <strong>${escapeHtml(number)}</strong>
      <span>PREVIEW PLACEHOLDER · 16:10</span>
    </div>
  `;
}

function renderProjects() {
  const container = document.querySelector("#project-list");
  if (!container) return;

  container.innerHTML = CONFIG.projects
    .map((project) => {
      const isPlaceholder = Boolean(project.placeholder);
      const hasImage = Boolean(project.image && project.image.trim());
      const hasGithub = !isPlaceholder && isValidUrl(project.github);
      const techs = Array.isArray(project.technologies)
        ? project.technologies.filter(Boolean)
        : [];

      return `
      <article class="project-row${isPlaceholder ? " is-placeholder" : ""}">
        <div class="project-visual" data-project-number="${escapeHtml(project.number)}">
          ${
            hasImage
              ? `<img src="${escapeHtml(project.image)}" alt="Preview ${escapeHtml(project.name)}" loading="lazy">`
              : buildProjectPlaceholder(project.number)
          }
        </div>

        <div class="project-info">
          <div class="project-meta">
            <span>PROJECT ${escapeHtml(project.number)}</span>
            ${isPlaceholder ? `<span class="project-badge">PLACEHOLDER</span>` : ""}
          </div>

          <h3 class="project-title">${escapeHtml(project.name)}</h3>
          <p class="project-description">${escapeHtml(project.description)}</p>

          ${
            techs.length > 0
              ? `
            <div class="project-tech">
              ${techs.map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}
            </div>
          `
              : ""
          }

          ${
            hasGithub
              ? `
            <a
              class="project-link"
              href="${escapeHtml(project.github.trim())}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View on GitHub</span>
              ${ICONS.arrowUpRight}
            </a>
          `
              : ""
          }
        </div>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll(".project-visual img").forEach((img) => {
    img.addEventListener("error", () => {
      const box = img.closest(".project-visual");
      const number = box?.dataset.projectNumber || "00";
      if (box) box.innerHTML = buildProjectPlaceholder(number);
    });
  });
}

function renderSocials() {
  const container = document.querySelector("#social-list");
  if (!container) return;

  container.innerHTML = CONFIG.socials
    .map((social) => {
      const configured = isValidUrl(social.url);
      const iconSvg = ICONS[social.icon] || "";

      if (configured) {
        return `
        <a
          class="social-row"
          href="${escapeHtml(social.url.trim())}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-main">
            <span class="social-icon">${iconSvg}</span>
            <span class="social-name">${escapeHtml(social.name)}</span>
            ${social.handle ? `<span class="social-handle">${escapeHtml(social.handle)}</span>` : ""}
          </span>
          ${ICONS.arrowUpRight}
        </a>
      `;
      }

      return `
      <div class="social-row is-unconfigured">
        <span class="social-main">
          <span class="social-icon">${iconSvg}</span>
          <span class="social-name">${escapeHtml(social.name)}</span>
        </span>
        <span class="social-status">Belum ditautkan</span>
      </div>
    `;
    })
    .join("");
}

function applyProfileImage() {
  const frame = document.querySelector(".photo-frame");
  if (!frame || !CONFIG.profileImage) return;

  const placeholder = frame.querySelector(".photo-placeholder");
  const image = document.createElement("img");
  image.src = CONFIG.profileImage;
  image.alt = "Foto profil Ahmad Fadil Mubarrok";
  image.loading = "eager";

  image.addEventListener("load", () => {
    if (placeholder) placeholder.remove();
  });
  image.addEventListener("error", () => image.remove());
  frame.appendChild(image);
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!toggle || !links) return;

  function setMenuOpen(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
    document.documentElement.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && links.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  const sections = document.querySelectorAll("main section[id]");
  if (!("IntersectionObserver" in window)) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
    },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

renderSkills();
renderProjects();
renderSocials();
applyProfileImage();
setupNavigation();