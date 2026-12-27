/* ==========================================================
   Site-wide settings. Edit this block to update the sidebar
   on every page at once.
   ========================================================== */
const SITE = {
  name: "Vinh Pham",
  role: "Undergraduate Researcher",
  affiliation: "Mathematics (Probability & Statistics)<br>Georgia Institute of Technology",
  tags: [["Time Series", "c-ts"], ["Interpretability", "c-int"], ["AI Alignment", "c-ali"]],
  photo: "assets/img/profile.jpg",      // drop your photo here; initials show until then
  initials: "VP",
  links: [
    { label: "Email", href: "mailto:vpham47@gatech.edu", icon: "mail" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=ACfSsccAAAAJ&hl=en", icon: "scholar" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vinh-pham-hien-16a53326b/", icon: "linkedin" },
    { label: "CV (PDF)", href: "assets/cv.pdf", icon: "file" }
  ],
  nav: [
    { label: "About", id: "about" },
    { label: "Research", id: "research" },
    { label: "News", id: "news" },
    { label: "Publications", id: "publications" },
    { label: "Experience", id: "experience" },
    { label: "Talks", id: "talks" },
    { label: "Teaching", id: "teaching" },
    { label: "Education", id: "education" }
  ],
  updated: "December 2026"
};

const ICONS = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  scholar: '<path d="M12 4L2 9l10 5 10-5-10-5z"/><path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'
};

(function () {
  const body = document.body;
  const root = body.dataset.root || "";           // "" on the homepage, "../" on paper pages
  const isHome = body.dataset.page === "home";
  const sb = document.getElementById("sidebar");
  if (!sb) return;

  const url = (h) => (/^(https?:|mailto:|#)/.test(h) ? h : root + h);
  const navHref = (id) => (isHome ? "#" + id : root + "index.html#" + id);

  sb.innerHTML = `
    <a href="${root}index.html" class="avatar" aria-label="Home">
      <img src="${url(SITE.photo)}" alt="Photo of ${SITE.name}">
    </a>
    <p class="sb-name">${SITE.name}</p>
    <p class="sb-role">${SITE.role}</p>
    <p class="sb-aff">${SITE.affiliation}</p>
    <div class="sb-tags">${SITE.tags.map(([t, c]) => `<span class="${c}">${t}</span>`).join("")}</div>
    <ul class="sb-links">
      ${SITE.links.map((l) => `<li><a href="${url(l.href)}" title="${l.label}" aria-label="${l.label}"
        ${/^https?:/.test(l.href) ? 'target="_blank" rel="noopener"' : ""}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[l.icon]}</svg></a></li>`).join("")}
    </ul>
    <nav class="sb-nav" aria-label="Sections">
      <ul>${SITE.nav.map((n) => `<li><a href="${navHref(n.id)}" data-id="${n.id}">${n.label}</a></li>`).join("")}</ul>
    </nav>
    <p class="sb-foot">Updated ${SITE.updated}</p>`;

  // Photo fallback to initials
  const img = sb.querySelector(".avatar img");
  img.addEventListener("error", () => {
    img.replaceWith(Object.assign(document.createElement("span"), { className: "initials", textContent: SITE.initials }));
  });

  // Highlight the current section on the homepage
  if (isHome && "IntersectionObserver" in window) {
    const links = [...sb.querySelectorAll(".sb-nav a")];
    const setActive = (id) => links.forEach((a) => a.classList.toggle("active", a.dataset.id === id));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    SITE.nav.forEach((n) => { const s = document.getElementById(n.id); if (s) obs.observe(s); });
  } else if (body.dataset.page === "paper") {
    const a = sb.querySelector('.sb-nav a[data-id="publications"]');
    if (a) a.classList.add("active");
  }

  // Copy buttons for BibTeX blocks
  document.querySelectorAll("pre.bibtex").forEach((pre) => {
    const b = document.createElement("button");
    b.className = "copy-btn"; b.type = "button"; b.textContent = "Copy";
    b.onclick = () => {
      const text = pre.querySelector("code").innerText;
      navigator.clipboard.writeText(text).then(() => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1500); });
    };
    pre.appendChild(b);
  });

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
