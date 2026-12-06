const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>'
};

/* ---------- Helper ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}


function createMedia(src, alt, placeholderText) {
  const wrap = el("div", "media");
  wrap.dataset.placeholder = placeholderText;

  const img = new Image();
  img.alt = alt;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    img.remove();
    wrap.classList.add("is-empty");
  });
  img.src = src;
  wrap.append(img);
  return wrap;
}

function isRealLink(url) {
  return typeof url === "string" && url.trim() !== "" && url.trim() !== "#";
}


function renderProfile() {
  document.title = "Portfolio | " + PROFILE.name;
  document.getElementById("brand").textContent = PROFILE.initials;
  document.getElementById("heroRole").textContent = PROFILE.role;
  document.getElementById("heroName").textContent = PROFILE.name;
  document.getElementById("heroTagline").textContent = PROFILE.tagline;
  document.getElementById("footerName").textContent = PROFILE.name;
  document.getElementById("year").textContent = new Date().getFullYear();

  const photo = document.getElementById("heroPhoto");
  const media = createMedia(PROFILE.photo, "Foto " + PROFILE.name, "Taruh foto di assets/foto.jpg");
  photo.dataset.placeholder = media.dataset.placeholder;
  photo.append(...media.childNodes);
  const img = photo.querySelector("img");
  if (img) {
    img.addEventListener("error", () => photo.classList.add("is-empty"));
  } else {
    photo.classList.add("is-empty");
  }
}


function renderProjects() {
  const list = document.getElementById("projectList");

  PROJECTS.forEach((project) => {
    const card = el("article", "card");
    card.append(createMedia(project.image, project.title, "Gambar karya"));

    const body = el("div", "card-body");
    body.append(el("h3", "card-title", project.title));
    body.append(el("p", "card-text", project.description));

    const tags = el("ul", "tags");
    project.tags.forEach((tag) => tags.append(el("li", "tag", tag)));
    body.append(tags);

    if (isRealLink(project.link)) {
      const link = el("a", "card-link", project.linkLabel || "Lihat project");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.append(link);
    }

    card.append(body);
    list.append(card);
  });
}

/* ---------- Render: sertifikasi ---------- */

function renderCertificates() {
  const list = document.getElementById("certList");

  CERTIFICATES.forEach((cert) => {
    const card = el("article", "card");
    card.append(createMedia(cert.image, "Sertifikat " + cert.title, "Taruh gambar sertifikat"));

    const body = el("div", "card-body");
    body.append(el("h3", "card-title", cert.title));
    body.append(el("p", "card-meta", cert.issuer + " \u2022 " + cert.year));

    if (isRealLink(cert.link)) {
      const link = el("a", "card-link", "Verifikasi sertifikat");
      link.href = cert.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.append(link);
    }

    card.append(body);
    list.append(card);
  });
}

/* ---------- Render: service & skills ---------- */

function renderSkills() {
  const services = document.getElementById("serviceList");
  SERVICES.forEach((service) => {
    const item = el("li", "service-item");
    item.append(el("h4", "service-title", service.title));
    item.append(el("p", "service-text", service.description));
    services.append(item);
  });

  const groups = document.getElementById("skillGroups");
  SKILLS.forEach((group) => {
    const block = el("div", "skill-group");
    block.append(el("h4", "skill-group-title", group.group));
    const tags = el("ul", "tags");
    group.items.forEach((skill) => tags.append(el("li", "tag", skill)));
    block.append(tags);
    groups.append(block);
  });
}

/* ---------- Render: kontak ---------- */

function renderContacts() {
  const list = document.getElementById("contactList");

  CONTACTS.forEach((contact) => {
    const link = el("a", "contact-link");
    link.href = contact.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", contact.label);
    link.title = contact.label;

    const icon = el("span", "contact-icon");
    icon.innerHTML = ICONS[contact.icon] || "";
    link.append(icon);
    link.append(el("span", "contact-label", contact.label));

    list.append(link);
  });
}

/* ---------- Navigasi ---------- */

function setupNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu");
    });
  });

  // Tandai menu yang sedang dilihat
  const links = Array.from(nav.querySelectorAll("a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Jalankan ---------- */

renderProfile();
renderProjects();
renderCertificates();
renderSkills();
renderContacts();
setupNav();
