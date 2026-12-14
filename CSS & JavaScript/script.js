const ACTIVITIES = [
  {
    title: "Quiz 1: Emerging Technologies",
    category: "Quizzes",
    date: "2026-08-27",
    images: ["images/Quizzes/Quiz1_DCIT26_front.jpg", "images/Quizzes/Quiz1_DCIT26_back.jpg"],
    score: "18/20",
    summary: "Assessment in a form of Quiz about Emerging Technologies",
    details: "Quiz about characteristics of Emerging Technologies and types of Emerging Technologies such as A.I, Machine Learning, Augmented Reality (AR), Cloud Computing, Quantum Computing, and Industrial Revolution.",
  },
  {
    title: "Quiz 2: Requirements Analysis & Unified Modeling Language",
    category: "Quizzes",
    date: "2026-10-01",
    images: ["images/Quizzes/QUIZ2_DCIT26.jpg"],
    score: "20/20",
    summary: "Assessment in a form of online quiz about Requirements Analysis & Unified Modeling Language (UML)",
    details: "Quiz about Requirements Analysis & Unified Modeling Language.",
  },
  {
    title: "Quiz 3: The SOLID Principles",
    category: "Quizzes",
    date: "2026-10-01",
    images: ["images/Quizzes/QUIZ3_DCIT26.jpg"],
    score: "20/20",
    summary: "Assessment in a form of online quiz about SOLID Principles.",
    details: "Quiz about SOLID Principles.",
  },
  {
    title: "Long Quiz:  Emerging Technologies, Requirements Analysis, SOLID Principles & Design Patterns.",
    category: "Quizzes",
    date: "2026-10-01",
    images: ["images/Quizzes/LONGQUIZ_DCIT26.jpg"],
    score: "45/45",
    summary: "Serve as a reviewer for the whole midterms examinations.",
    details: "Quiz about Emerging Technologies, Requirements Analysis, SOLID Principles & Design Patterns.",
  },
  {
    title: "MIDTERMS EXAMS DCIT 26",
    category: "Examinations",
    date: "2026-10-06",
    images: ["images/Examinations/MIDTERMS_EXAM_DCIT26.jpg"],
    score: "69/70",
    summary: "Examinations for MIDTERMS DCIT 26.",
    details: "Assessment of the Midterms lessons in the form of examination.",
  },
  {
    title: "Quiz 4: Software Review & Inspection",
    category: "Quizzes",
    date: "2026-11-21",
    images: ["images/Quizzes/QUIZ4_DCIT26.jpg"],
    score: "20/20",
    summary: "Assessment in a form of online quiz about the Software Review & Inspection.",
    details: "Quiz about the Software Review & Inspection.",
  },
  {
    title: "Quiz 5: Advanced Software Architecture and Design Principles",
    category: "Quizzes",
    date: "2026-11-21",
    images: ["images/Quizzes/QUIZ5_DCIT26.jpg"],
    score: "20/20",
    summary: "Assessment in a form of online quiz about Advanced Software Architecture and Design Principles.",
    details: "Quiz about Advanced Software Architecture and Design Principles.",
  },
];

function setupLog(tabsId, gridId, entries, allLabel, emptyText){
  const tabs = document.getElementById(tabsId);
  const grid = document.getElementById(gridId);
  const categories = ["all", ...new Set(entries.map(entry => entry.category))];
  let activeFilter = "all";

  function render(){
    tabs.innerHTML = categories.map(category => `
      <button class="filter-tab ${category === activeFilter ? "active" : ""}"
              data-filter="${escapeHTML(category)}"
              role="tab"
              aria-selected="${category === activeFilter}">
        ${category === "all" ? allLabel : escapeHTML(category)}
      </button>
    `).join("");

    const visibleEntries = entries.filter(entry =>
      activeFilter === "all" || entry.category === activeFilter
    );
    renderLogCards(grid, visibleEntries, emptyText);
  }

  tabs.addEventListener("click", event => {
    const button = event.target.closest(".filter-tab");
    if (!button) return;

    activeFilter = button.dataset.filter;
    render();
    tabs.querySelector(".filter-tab.active").focus();
  });

  render();
}

function renderLogCards(grid, list, emptyText, showDocumentationLinks = false){
  if (list.length === 0){
    grid.innerHTML = `<p class="log-empty">${escapeHTML(emptyText)}</p>`;
    return;
  }

  grid.innerHTML = list.map((a, index) => {
    const thumb = getImages(a)[0] || "";
    return `
    <article class="log-card" tabindex="0" data-index="${index}">
      <div class="card-thumb">
        ${thumb ? `
          <img src="${escapeHTML(thumb)}" alt="${escapeHTML(a.title)}"
               loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        ` : ""}
        <span class="card-thumb-fallback" ${thumb ? "" : `style="display:flex;"`}>
          ${thumb ? "Image not found" : "No image set"}
        </span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHTML(a.title)}</h3>
        <p class="card-desc">${escapeHTML(a.summary)}</p>
        <div class="card-meta">
          <span>${formatDate(a.date)}</span>
        </div>
        ${a.score ? `<p class="card-score">Score: <strong>${escapeHTML(a.score)}</strong></p>` : ""}
        ${showDocumentationLinks && a.documentation ? `
          <div class="doc-actions">
            <a class="doc-btn primary" href="${escapeHTML(a.documentation)}" target="_blank" rel="noopener">
              View Documentation &#8599;
            </a>
          </div>
        ` : ""}
      </div>
    </article>
  `;
  }).join("");

  grid.querySelectorAll(".log-card").forEach(card => {
    const open = () => openModal(list[Number(card.dataset.index)]);
    card.addEventListener("click", event => {
      if (!event.target.closest("a")) open();
    });
    card.addEventListener("keydown", event => {
      if (event.target === card && (event.key === "Enter" || event.key === " ")){
        event.preventDefault();
        open();
      }
    });
  });
}

const backdrop = document.getElementById("modalBackdrop");
let galleryImages = [];
let galleryIndex = 0;

function getImages(activity){
  if (Array.isArray(activity.images) && activity.images.length) return activity.images;
  if (activity.image) return [activity.image];
  return [];
}

function openModal(activity){
  document.getElementById("modalCategory").textContent = activity.category;
  document.getElementById("modalTitle").textContent = activity.title;
  document.getElementById("modalDate").textContent = formatDate(activity.date);

  galleryImages = getImages(activity);
  galleryIndex = 0;

  const scoreHTML = activity.score
    ? `<p class="modal-score">Score: <strong>${escapeHTML(activity.score)}</strong></p>`
    : "";

  document.getElementById("modalBody").innerHTML =
    `<div class="modal-thumb" id="modalThumb"></div>${scoreHTML}<p>${escapeHTML(activity.details || activity.summary)}</p>`;

  renderGalleryImage();

  backdrop.classList.add("open");
  document.getElementById("modalClose").focus();
}

function renderGalleryImage(){
  const thumb = document.getElementById("modalThumb");
  const src = galleryImages[galleryIndex] || "";
  const title = document.getElementById("modalTitle").textContent;
  const multiple = galleryImages.length > 1;

  thumb.innerHTML = `
    ${src ? `
      <img src="${escapeHTML(src)}" alt="${escapeHTML(title)}"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
    ` : ""}
    <span class="modal-thumb-fallback" ${src ? "" : `style="display:flex;"`}>
      ${src ? "Image not found" : "No image set"}
    </span>
    ${multiple ? `
      <button type="button" class="gallery-nav gallery-prev" aria-label="Previous photo">&#8249;</button>
      <button type="button" class="gallery-nav gallery-next" aria-label="Next photo">&#8250;</button>
      <span class="gallery-counter">${galleryIndex + 1} / ${galleryImages.length}</span>
    ` : ""}
  `;

  if (multiple){
    thumb.querySelector(".gallery-prev").addEventListener("click", () => moveGallery(-1));
    thumb.querySelector(".gallery-next").addEventListener("click", () => moveGallery(1));
  }

  const img = thumb.querySelector("img");
  if (img){
    img.addEventListener("click", openLightbox);
  }
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

lightbox.insertAdjacentHTML("beforeend", `
  <div class="lightbox-controls" hidden>
    <button type="button" class="gallery-nav gallery-prev" aria-label="Previous full-size photo">&#8249;</button>
    <button type="button" class="gallery-nav gallery-next" aria-label="Next full-size photo">&#8250;</button>
    <span class="gallery-counter" aria-live="polite"></span>
  </div>
`);

const lightboxControls = lightbox.querySelector(".lightbox-controls");
const lightboxCounter = lightboxControls.querySelector(".gallery-counter");

lightboxControls.querySelector(".gallery-prev").addEventListener("click", () => moveGallery(-1));
lightboxControls.querySelector(".gallery-next").addEventListener("click", () => moveGallery(1));

function moveGallery(offset){
  if (galleryImages.length < 2) return;

  galleryIndex = (galleryIndex + offset + galleryImages.length) % galleryImages.length;
  renderGalleryImage();

  if (lightbox.classList.contains("open")) renderLightboxImage();
}

function renderLightboxImage(){
  lightboxImg.src = galleryImages[galleryIndex];
  lightboxImg.alt = document.getElementById("modalTitle").textContent;
  lightboxControls.hidden = galleryImages.length < 2;
  lightboxCounter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
}

function openLightbox(){
  renderLightboxImage();
  lightbox.classList.add("open");
  document.getElementById("lightboxClose").focus();
}

function closeLightbox(){
  lightbox.classList.remove("open");
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

function closeModal(){
  backdrop.classList.remove("open");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){
    if (lightbox.classList.contains("open")){ closeLightbox(); return; }
    closeModal();
  }
  if (!backdrop.classList.contains("open")) return;
  if (e.key === "ArrowRight") moveGallery(1);
  if (e.key === "ArrowLeft") moveGallery(-1);
});

// Project entries use the same fields as Activities.
const PROJECT_SCORES = [
  {
    title: "DIT Faculty Project Evaluation",
    category: "Evaluations",
    date: "2026-12-05",
    score: "88/100",
    summary: "Evaluation by recommended DIT Instructors.",
    images: [
      "images/Projects/DIT_FACULTY_PROJECT_EVALUATION_DCIT26.jpg",
      "images/Projects/DIT_FACULTY_PROJECT_EVALUATION_DCIT26_2.jpg",
    ],
  },
  {
    title: "Final Project Evaluation",
    category: "Evaluations",
    date: "2026-12-11",
    score: "96/100",
    summary: "Final evaluation for the system.",
    images: [
      "images/Projects/FINAL_PROJECT_EVALUATION_DCIT26.jpg",
      "images/Projects/FINAL_PROJECT_EVALUATION_DCIT26_2.jpg",
    ],
  },
];

const PROJECT_DOCS = [
  {
    title: "02-Apply-SRP-and-OCP",
    category: "Documentation",
    date: "2026-11-10",
    summary: "Final documentation for the invenPOS project.",
    images: ["images/Project Documentation/ACT2_SRP_AND_OCP_APPLICATION.jpg"],
    documentation: "https://drive.google.com/file/d/1H-XoLKPApvfbwz8jJs9rD5TUbt9w5R07/view?usp=sharing",
  },

   {
    title: "03-Apply-SOLID-Principles",
    category: "Documentation",
    date: "2026-11-10",
    summary: "Final documentation for the invenPOS project.",
    images: ["images/Project Documentation/ACT3_SOLID_PRINCIPLES_APPLICATION.jpg"],
    documentation: "https://drive.google.com/file/d/1iGqfpYXvxm-B_VuslfHNQ3ejlC6n2RL0/view?usp=sharing",
  },

  {
    title: "04-Apply-Adapter-Pattern",
    category: "Documentation",
    date: "2026-11-10",
    summary: "Final documentation for the invenPOS project.",
    images: ["images/Project Documentation/ACT4_ADAPTER_PATTERN_APPLICATION.jpg"],
    documentation: "https://drive.google.com/file/d/1cYaLXfYTo-vg8IxO3P8fEWPhTGFO3KHh/view?usp=sharing",
  },

  {
    title: "05-Apply-Observer-Pattern",
    category: "Documentation",
    date: "2026-11-10",
    summary: "Final documentation for the invenPOS project.",
    images: ["images/Project Documentation/ACT5_OBSERVER_PATTERN_APPLICATION.jpg"],
    documentation: "https://drive.google.com/file/d/1k2NjBlJGdUtYs8Vj7ewRCv8wB06ojEGc/view?usp=sharing",
  },

  {
    title: "06-Apply-Design-Pattern",
    category: "Documentation",
    date: "2026-11-10",
    summary: "Final documentation for the invenPOS project.",
    images: ["images/Project Documentation/ACT6_DESIGN_PATTERN_APPLICATION.jpg"],
    documentation: "https://drive.google.com/file/d/11Fl4-vFEzajMnbO9R2HYYQUh42tL0CWl/view?usp=sharing",
  },
];

function setupScrollSpy(){
  const links = document.querySelectorAll(".nav-link");
  const sections = [...links].map(t => document.getElementById(t.dataset.target));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        links.forEach(t => t.classList.toggle("active", t.dataset.target === entry.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => s && observer.observe(s));
}

function formatDate(iso){
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function escapeHTML(str){
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML.replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  setupLog("filterTabs", "logGrid", ACTIVITIES, "All Activities", "No activities logged in this category yet.");
  renderLogCards(document.getElementById("scoresGrid"), PROJECT_SCORES, "No project scores added yet.");
  renderLogCards(document.getElementById("docsGrid"), PROJECT_DOCS, "No project documentation added yet.", true);
  setupScrollSpy();
});