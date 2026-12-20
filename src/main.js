import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";
import {
  SITE_INFO,
  COURSES,
  TESTIMONIALS,
  LIFE_AT_MEGARYSE,
  toCourseSlug,
  getUniversityBySlug,
  getUniversitiesForCourse
} from "./data/megaryseData.js";
import { renderHomePage } from "./pages/renderHome.js";
import {
  renderAboutPage,
  renderUniversitiesPage,
  renderUniversityDetailPage,
  renderCoursesPage,
  renderCategoryCoursesPage,
  renderCourseDetailPage,
  renderCareersPage,
  renderContactPage
} from "./pages/renderPages.js";
import {
  renderCoursesCardsMarkup,
  renderCoursesListMarkup,
  renderCategoryPillsMarkup,
  renderCoursesResultsSummary,
  renderCoursesMoreMarkup,
  getCategoryFromSlug
} from "./pages/coursesController.js";
import { createTicketFooterMarkup, initTicketFooter } from "./components/ticketFooter.js";

gsap.registerPlugin(ScrollTrigger);

const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const ENQUIRE_COURSES = [
  "Bachelor of Commerce (B.Com)",
  "Bachelor of Business Administration (BBA)",
  "Bachelor of Computer Applications (BCA)",
  "Bachelor of Arts (BA)",
  "Master of Business Administration (MBA)",
  "Master of Computer Applications (MCA)",
  "Master of Arts (MA)",
  "Master of Science (M.Sc)",
  "MBA for Working Professionals (MBA WX)",
  "Online Diploma Programmes",
  "Certificate Programme in Digital Marketing (CPDM)",
  "Certificate Programme in Hospital & Healthcare Management (CPHAHM)"
];

const PRIMARY_ROUTES = [
  ["Home", "/"],
  ["About", "/about"],
  ["Universities", "/universities"],
  ["Courses", "/courses"],
  ["Careers", "/careers"],
  ["Contact", "/contact"]
];

const PATHFINDER_QUESTIONS = [
  {
    prompt: "What is your main goal right now?",
    answers: [
      { label: "Move into management or leadership.", value: "mba" },
      { label: "Build software, AI, or data science skills.", value: "tech" },
      { label: "Advance in finance, banking, or accounting.", value: "commerce" },
      { label: "Grow in media, policy, or humanities.", value: "arts" }
    ]
  },
  {
    prompt: "Where are you in your academic or work journey?",
    answers: [
      { label: "Working professional seeking a promotion.", value: "mba" },
      { label: "Graduate ready for a technical specialization.", value: "tech" },
      { label: "Commerce graduate or 10+2 finance learner.", value: "commerce" },
      { label: "Creative thinker or communicator.", value: "arts" }
    ]
  },
  {
    prompt: "Which learning format fits your week best?",
    answers: [
      { label: "Weekend & flexible online MBA case studies.", value: "mba" },
      { label: "Hands-on virtual labs & coding projects.", value: "tech" },
      { label: "Structured accounting, taxation & FinTech tracks.", value: "commerce" },
      { label: "Research, media, and critical-thinking modules.", value: "arts" }
    ]
  },
  {
    prompt: "Pick the outcome that excites you most.",
    answers: [
      { label: "Leading teams, strategy & business growth.", value: "mba" },
      { label: "Architecting cloud, AI, or analytics systems.", value: "tech" },
      { label: "Mastering corporate finance, ACCA, or auditing.", value: "commerce" },
      { label: "Shaping stories, public policy, or education.", value: "arts" }
    ]
  }
];

const PATHFINDER_RESULTS = {
  mba: {
    title: "Management & Leadership Track",
    body: "Explore Online MBA, BBA, or MBA WX (for working professionals) across VIT, Amity, Manipal University Jaipur, NMIMS, SMU, Bennett University, and Dr. D. Y. Patil Pune.",
    ctaHref: "/courses",
    ctaLabel: "Explore MBA & BBA Programs ↗"
  },
  tech: {
    title: "Technology, AI & Data Track",
    body: "Explore Online MCA, BCA, and M.Sc Data Science with specializations in AI & ML, Cloud Security, and Data Engineering at VIT, Amity, Manipal, SMU, and DY Patil.",
    ctaHref: "/courses",
    ctaLabel: "Explore MCA, BCA & Data Science ↗"
  },
  commerce: {
    title: "Commerce, Finance & FinTech Track",
    body: "Explore Online B.Com, M.Com, and NMIMS Finance Diplomas—with options in ACCA International Finance, Banking & FinTech, and Financial Management.",
    ctaHref: "/courses",
    ctaLabel: "Explore B.Com & M.Com Programs ↗"
  },
  arts: {
    title: "Humanities, Media & Policy Track",
    body: "Explore Online BA, MA Economics, MA Journalism & Mass Communication, MA English, MA Political Science, and MA Sociology across SMU, MUJ, and Amity.",
    ctaHref: "/courses",
    ctaLabel: "Explore BA & MA Programs ↗"
  }
};

const app = document.querySelector("#app");
const ticketFooterApi = createTicketFooterMarkup();

app.innerHTML = `
  <div class="page-shell">
    <div class="noise" aria-hidden="true"></div>
    <div class="cursor-glow" aria-hidden="true"></div>
    <div class="topbar">
      <strong>ADMISSIONS OPEN 2026:</strong> Explore UGC-entitled online degrees from 7 top partner universities ·
      <a href="/courses" data-route>Browse Programs →</a>
    </div>

    <header class="site-header">
      <div class="container">
        <nav class="nav" aria-label="Primary navigation">
          <a class="brand" href="/" data-route aria-label="MegaRyse home">
            <img class="brand-logo-img" src="${SITE_INFO.assets.logo}" alt="MegaRyse EduCntr" />
          </a>
          <div class="nav-links" id="primary-nav-links">
            ${PRIMARY_ROUTES.map(([label, href]) => `<a href="${href}" data-route data-nav-path="${href}">${label}</a>`).join("")}
          </div>
          <div class="nav-actions-group">
            <button class="nav-cta" type="button" data-open-enquire>ENQUIRE NOW <span>↗</span></button>
            <button class="nav-toggle" id="nav-toggle-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
              <span class="burger-lines" aria-hidden="true"><i></i><i></i><i></i></span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <div class="mobile-drawer-backdrop" id="mobile-drawer" hidden aria-hidden="true">
      <div class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div class="mobile-drawer-head">
          <a class="brand" href="/" data-route aria-label="MegaRyse home">
            <img class="mobile-drawer-logo" src="${SITE_INFO.assets.logo}" alt="MegaRyse EduCntr" />
          </a>
          <button class="mobile-drawer-close" type="button" id="mobile-drawer-close" aria-label="Close navigation menu">×</button>
        </div>

        <nav class="mobile-drawer-links" aria-label="Mobile menu">
          ${PRIMARY_ROUTES.map(([label, href], idx) => `
            <a class="mobile-nav-item" href="${href}" data-route data-nav-path="${href}">
              <span class="mobile-nav-num">0${idx + 1}</span>
              <span class="mobile-nav-label">${label}</span>
              <span class="mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          `).join("")}
        </nav>

        <div class="mobile-drawer-footer">
          <button class="button primary mobile-drawer-cta" type="button" data-open-enquire>
            Free Career Counselling <span>↗</span>
          </button>
          <div class="mobile-drawer-contacts">
            <a href="${SITE_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href="${SITE_INFO.phoneHref}">${SITE_INFO.phone}</a>
            <a href="mailto:${SITE_INFO.email}">${SITE_INFO.email}</a>
          </div>
        </div>
      </div>
    </div>

    <main id="top"></main>

    ${ticketFooterApi.html}

    <div class="floating-actions">
      <button type="button" class="scroll-top-btn" id="scroll-top-btn" aria-label="Scroll to top">↑</button>
      <a class="whatsapp-fab" href="${SITE_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <span class="whatsapp-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </span>
      </a>
    </div>

    <div class="scholarship-alert-wrap" id="scholarship-alert-wrap">
      <div class="scholarship-bell-shell">
        <button type="button" class="scholarship-bell-btn" id="scholarship-bell-btn" aria-label="Scholarship Alert — Open scholarship enquiry form">
          <span class="scholarship-bell-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span class="scholarship-bell-dot"></span>
          </span>
          <span class="scholarship-bell-label">Scholarship Alert</span>
        </button>
        <button type="button" class="scholarship-bell-close" id="scholarship-bell-close" aria-label="Remove scholarship alert" title="Remove">×</button>
      </div>
    </div>

    <div class="modal-backdrop" id="modal-root" hidden aria-hidden="true"></div>
  </div>
`;

const mainEl = document.querySelector("main#top");
const modalRoot = document.querySelector("#modal-root");
const navToggle = document.querySelector("#nav-toggle-btn");
const mobileDrawer = document.querySelector("#mobile-drawer");
const mobileDrawerClose = document.querySelector("#mobile-drawer-close");
const navLinks = document.querySelector(".nav-links");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setMobileMenuOpen(open) {
  if (!mobileDrawer || !navToggle) return;
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    mobileDrawer.hidden = false;
    mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => mobileDrawer.classList.add("is-open"));
    if (!reducedMotion) {
      gsap.fromTo(
        mobileDrawer.querySelectorAll(".mobile-nav-item"),
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.36, stagger: 0.045, ease: "power3.out", clearProps: "transform" }
      );
    }
  } else {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      if (!mobileDrawer.classList.contains("is-open")) mobileDrawer.hidden = true;
    }, 240);
  }
}

let currentCourseFilter = "postgraduate";
let currentUniCategory = "all";
let currentCourseUniSlug = "";
let currentCourseQuery = "";
let showAllCourses = false;

function closeModal() {
  if (!modalRoot) return;
  modalRoot.hidden = true;
  modalRoot.setAttribute("aria-hidden", "true");
  modalRoot.innerHTML = "";
  document.body.style.overflow = "";
}

function openModal(html) {
  if (!modalRoot) return;
  modalRoot.innerHTML = html;
  modalRoot.hidden = false;
  modalRoot.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  modalRoot.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });
}

modalRoot?.addEventListener("click", (event) => {
  if (event.target === modalRoot) closeModal();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (modalRoot && !modalRoot.hidden) closeModal();
    else if (mobileDrawer && !mobileDrawer.hidden) setMobileMenuOpen(false);
  }
});

function openEnquireModal(preselectedCourse = "", modalMeta = null) {
  const eyebrowText = modalMeta?.eyebrow || "Free Counselling";
  openModal(`
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="enquire-modal-title">
      <div class="modal-header">
        <div>
          <span class="eyebrow" style="color:var(--lime)">${eyebrowText}</span>
          <h3 id="enquire-modal-title">Still wondering which course is right for you?</h3>
          <p>Tell us a bit about yourself and we'll help you find the best fit.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Close modal">×</button>
      </div>
      <form class="contact-form modal-form" id="enquire-modal-form">
        <div class="form-row">
          <div class="field">
            <label for="enq-name">Full Name *</label>
            <input id="enq-name" required placeholder="Full Name" />
          </div>
          <div class="field">
            <label for="enq-mobile">Mobile Number (+91) *</label>
            <input id="enq-mobile" type="tel" required placeholder="10-digit mobile number" />
          </div>
        </div>
        <div class="field">
          <label for="enq-email">Email *</label>
          <input id="enq-email" type="email" required placeholder="yourname@gmail.com" />
        </div>
        <div class="form-row">
          <div class="field">
            <label for="enq-course">Course *</label>
            <select id="enq-course" required>
              <option value="">Select Course</option>
              ${ENQUIRE_COURSES.map((c) => `<option value="${c}" ${preselectedCourse === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="enq-state">State *</label>
            <select id="enq-state" required>
              <option value="">Select State</option>
              ${INDIAN_STATES.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
        </div>
        <button class="form-submit" type="submit">SUBMIT ENQUIRY ↗</button>
        <div class="form-success" id="enq-modal-success">Form Submitted! We've received your enquiry and our team will get back to you soon.</div>
      </form>
    </div>
  `);

  modalRoot.querySelector("#enquire-modal-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    modalRoot.querySelector("#enq-modal-success")?.classList.add("is-visible");
    event.currentTarget.reset();
  });
}

function openCourseUniversitiesModal(courseId) {
  const course = COURSES.find((c) => c.id === Number(courseId));
  if (!course) return;
  const unis = getUniversitiesForCourse(course.id);
  const cSlug = toCourseSlug(course.shortName);

  openModal(`
    <div class="modal-card modal-card-sm" role="dialog" aria-modal="true" aria-labelledby="uni-select-title">
      <div class="modal-header">
        <div>
          <span class="eyebrow" style="color:var(--lime)">${course.shortName} · ${course.duration}</span>
          <h3 id="uni-select-title">Universities offering ${course.fullName}</h3>
          <p>Select a university to inspect full curriculum, fees, EMI &amp; eligibility.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Close modal">×</button>
      </div>
      <div class="modal-body-pad">
        <div class="modal-uni-list">
          ${unis.map((u) => `
            <a class="modal-uni-item" href="/universities/${u.slug}/courses/${cSlug}" data-route>
              <img src="${u.logo}" alt="${u.name}" />
              <div>
                <strong>${u.name}</strong>
                <span>View ${course.shortName} details, fees &amp; eligibility</span>
              </div>
              <em>→</em>
            </a>
          `).join("")}
        </div>
      </div>
    </div>
  `);

  modalRoot.querySelectorAll("a[data-route]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const href = a.getAttribute("href");
      closeModal();
      navigateTo(href);
    });
  });
}

function openTestimonialModal(testimonialId) {
  const item = TESTIMONIALS.find((t) => t.id === testimonialId);
  if (!item) return;

  openModal(`
    <div class="modal-card modal-card-sm" role="dialog" aria-modal="true" aria-labelledby="story-modal-title">
      <div class="modal-header">
        <div>
          <span class="eyebrow" style="color:var(--lime)">Student Success Story · ${"★".repeat(item.rating)}</span>
          <h3 id="story-modal-title">${item.name}</h3>
          <p>${item.role}</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Close modal">×</button>
      </div>
      <div class="modal-body-pad">
        <blockquote class="story-modal-quote">“${item.text}”</blockquote>
        <div class="story-modal-person">
          <span class="story-face" aria-hidden="true">${item.initials}</span>
          <div>
            <strong>${item.name}</strong>
            <span>${item.role} · MegaRyse EduCntr</span>
          </div>
        </div>
      </div>
    </div>
  `);
}

function openLightboxModal(images, startIndex = 0, label = "Gallery") {
  let index = startIndex;

  function renderFrame() {
    const current = images[index];
    openModal(`
      <div class="modal-card modal-lightbox" role="dialog" aria-modal="true" aria-label="${label}">
        <div class="modal-header">
          <div>
            <span class="eyebrow" style="color:var(--lime)">${label} (${index + 1} / ${images.length})</span>
            <h3>${current.title || current.caption}</h3>
          </div>
          <button class="modal-close" type="button" data-close-modal aria-label="Close lightbox">×</button>
        </div>
        <div class="lightbox-stage">
          <img src="${current.src}" alt="${current.title || current.caption}" />
        </div>
        ${images.length > 1 ? `
          <div class="lightbox-controls">
            <button type="button" class="button secondary" id="lb-prev">← Previous</button>
            <button type="button" class="button primary" id="lb-next">Next →</button>
          </div>
        ` : ""}
      </div>
    `);

    modalRoot.querySelector("#lb-prev")?.addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      renderFrame();
    });
    modalRoot.querySelector("#lb-next")?.addEventListener("click", () => {
      index = (index + 1) % images.length;
      renderFrame();
    });
  }

  renderFrame();
}

function openCareerApplyModal(roleTitle) {
  const years = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Above 10 years"];
  const months = Array.from({ length: 13 }, (_, i) => String(i));

  openModal(`
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="career-apply-title">
      <div class="modal-header">
        <div>
          <span class="eyebrow" style="color:var(--lime)">Careers at MegaRyse</span>
          <h3 id="career-apply-title">Apply for ${roleTitle}</h3>
          <p>Tell us about your background and experience.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Close modal">×</button>
      </div>
      <form class="contact-form modal-form" id="career-apply-form">
        <div class="form-row">
          <div class="field">
            <label for="car-name">Full Name *</label>
            <input id="car-name" required placeholder="Full Name" />
          </div>
          <div class="field">
            <label for="car-mobile">Mobile Number (+91) *</label>
            <input id="car-mobile" type="tel" required placeholder="10-digit mobile number" />
          </div>
        </div>
        <div class="field">
          <label for="car-email">Email *</label>
          <input id="car-email" type="email" required placeholder="yourname@gmail.com" />
        </div>
        <div class="form-row">
          <div class="field">
            <label for="car-years">Work Experience (Years) *</label>
            <select id="car-years" required>
              <option value="">Years</option>
              ${years.map((y) => `<option value="${y}">${y}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="car-months">Months *</label>
            <select id="car-months" required>
              <option value="">Months</option>
              ${months.map((m) => `<option value="${m}">${m}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="car-note">What defines you for this role?</label>
          <textarea id="car-note" placeholder="Your aim, strengths, or what drives you..."></textarea>
        </div>
        <button class="form-submit" type="submit">SUBMIT APPLICATION ↗</button>
        <div class="form-success" id="career-apply-success">Application submitted! Our HR team (${SITE_INFO.hrEmail}) will get in touch soon.</div>
      </form>
    </div>
  `);

  modalRoot.querySelector("#career-apply-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    modalRoot.querySelector("#career-apply-success")?.classList.add("is-visible");
    event.currentTarget.reset();
  });
}

function initPathfinderQuiz() {
  const quizContent = document.querySelector("#quiz-content");
  if (!quizContent) return;

  let quizStep = 0;
  let selected = null;
  const scores = { mba: 0, tech: 0, commerce: 0, arts: 0 };

  function renderQuiz() {
    if (quizStep >= PATHFINDER_QUESTIONS.length) {
      const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      const res = PATHFINDER_RESULTS[winner];
      quizContent.innerHTML = `
        <div class="quiz-result">
          <span class="result-kicker">Recommended MegaRyse Pathway</span>
          <h3>${res.title}</h3>
          <p>${res.body}</p>
          <div class="hero-actions" style="margin-top:22px">
            <a class="button primary" href="${res.ctaHref}" data-route>${res.ctaLabel}</a>
            <button class="quiz-reset" type="button">Retake quiz</button>
          </div>
        </div>
      `;
      quizContent.querySelector(".quiz-reset")?.addEventListener("click", () => {
        quizStep = 0;
        selected = null;
        Object.keys(scores).forEach((k) => { scores[k] = 0; });
        renderQuiz();
      });
      bindRouteLinks(quizContent);
      return;
    }

    const question = PATHFINDER_QUESTIONS[quizStep];
    const progress = (quizStep / PATHFINDER_QUESTIONS.length) * 100;
    quizContent.innerHTML = `
      <div class="quiz-progress">
        <span>0${quizStep + 1} / 0${PATHFINDER_QUESTIONS.length}</span>
        <div class="progress-line"><i style="width:${progress || 12}%"></i></div>
        <span>${Math.round(progress || 0)}%</span>
      </div>
      <div class="quiz-question">
        <h3>${question.prompt}</h3>
        <div class="quiz-options">
          ${question.answers.map((ans, index) => `
            <button class="quiz-option" data-value="${ans.value}" type="button">
              <span>${String.fromCharCode(65 + index)} / </span>${ans.label}
            </button>
          `).join("")}
        </div>
        <div class="quiz-footer">
          <small>Choose the option that matches your goals today.</small>
          <button class="quiz-next" type="button" disabled>Next question →</button>
        </div>
      </div>
    `;

    const nextBtn = quizContent.querySelector(".quiz-next");
    quizContent.querySelectorAll(".quiz-option").forEach((button) => {
      button.addEventListener("click", () => {
        quizContent.querySelectorAll(".quiz-option").forEach((item) => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
        selected = button.dataset.value;
        nextBtn.disabled = false;
      });
    });

    nextBtn?.addEventListener("click", () => {
      if (!selected) return;
      scores[selected] += 1;
      quizStep += 1;
      selected = null;
      renderQuiz();
    });
  }

  renderQuiz();
}

function initAnimations(isHome) {
  ScrollTrigger.getAll().forEach((st) => st.kill());
  if (reducedMotion) {
    document.querySelectorAll(".counter").forEach((el) => {
      el.textContent = el.dataset.target || "0";
    });
    return;
  }

  if (isHome) {
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.45 })
      .from(".hero-title", { y: 40, opacity: 0, duration: 0.7 }, "-=0.2")
      .from(".hero-subtitle, .hero-actions, .hero-meta", { y: 22, opacity: 0, stagger: 0.08, duration: 0.5 }, "-=0.35")
      .from(".hero-art", { x: 50, rotation: 3, opacity: 0, duration: 0.85 }, "-=0.7");

    gsap.to(".ticker-track", { xPercent: -30, duration: 18, repeat: -1, ease: "none" });
    gsap.to(".hero-art", {
      y: -18,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
    });
  } else {
    gsap.from(".source-hero-copy", { y: 24, opacity: 0, duration: 0.55, ease: "power3.out" });
  }

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      y: 30,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  gsap.utils.toArray(".counter").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const proxy = { value: 0 };
    gsap.to(proxy, {
      value: target,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(proxy.value));
      }
    });
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 4;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -4;
      gsap.to(card, { rotationY: x, rotationX: y, transformPerspective: 700, duration: 0.3, overwrite: true });
    });
    card.addEventListener("pointerleave", () => {
      gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.5, ease: "power2.out" });
    });
  });
}

function bindRouteLinks(root = document) {
  root.querySelectorAll("a[data-route]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const targetUrl = link.getAttribute("href");
      if (targetUrl) navigateTo(targetUrl);
    });
  });
}

function updateSeo(pathname) {
  const map = {
    "/": ["MegaRyse — Transform Your Future with World-Class Education", "Trusted MBA and online degree consultancy. Compare programs from NMIMS, VIT, Manipal, Amity and more. Free counselling and admission guidance."],
    "/about": ["About MegaRyse | Online Education Consultancy", "Learn how MegaRyse connects learners with accredited online programs, career-focused counselling, and transparent admission support."],
    "/universities": ["Partner Universities | MegaRyse", "Explore accredited partner universities for online MBA, BBA, B.Com, MCA and more. Compare programs and apply with MegaRyse."],
    "/courses": ["Online Courses & Programs | MegaRyse", "Browse online MBA, BBA, B.Com, MCA and professional programs from leading universities. Filter by university and specialization."],
    "/careers": ["Careers at MegaRyse", "Join MegaRyse and help students access quality online education. View open roles and apply today."],
    "/contact": ["Contact MegaRyse | Get Free Counselling", "Reach MegaRyse for program counselling, admissions support, and university guidance. We respond quickly to every enquiry."]
  };

  let [title, desc] = map[pathname] || ["MegaRyse EduCntr", SITE_INFO.tagline];
  if (pathname.startsWith("/universities/") && pathname.includes("/courses/")) {
    const [, , uSlug, , cSlug] = pathname.split("/");
    const uni = getUniversityBySlug(uSlug);
    title = `${cSlug.toUpperCase()} at ${uni?.name || "Partner University"} | MegaRyse`;
    desc = "Program overview, eligibility, fees, and specializations for this online degree. Apply with MegaRyse counselling support.";
  } else if (pathname.startsWith("/courses/")) {
    const cSlug = pathname.split("/")[2];
    const cat = getCategoryFromSlug(cSlug);
    if (cat) {
      title = `All ${cat.label} Programs | MegaRyse`;
      desc = `Browse all ${cat.label.toLowerCase()} programs in a clean list view across MegaRyse partner universities and institutes.`;
    }
  } else if (pathname.startsWith("/universities/")) {
    const uSlug = pathname.split("/")[2];
    const uni = getUniversityBySlug(uSlug);
    title = `${uni?.name || "University"} Programs | MegaRyse`;
    desc = "View online programs, eligibility, and admission details for this partner university. Expert guidance from MegaRyse.";
  }

  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", desc);

  document.querySelectorAll("[data-nav-path]").forEach((a) => {
    const p = a.getAttribute("data-nav-path");
    const active = p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(`${p}/`);
    a.classList.toggle("is-active", active);
  });
}

function initCoursesInteractions() {
  const searchInput = mainEl.querySelector("#courses-search-input");
  const categoryBox = mainEl.querySelector("#courses-category-pills");
  const summaryBar = mainEl.querySelector("#courses-results-bar");
  const gridContainer = mainEl.querySelector("#courses-grid-container");
  const moreContainer = mainEl.querySelector("#courses-more-container");
  const heroTitle = mainEl.querySelector("#courses-hero-title");
  const heroSubtitle = mainEl.querySelector("#courses-hero-subtitle");

  if (!gridContainer) return;

  function bindGridEvents() {
    bindRouteLinks(gridContainer);

    gridContainer.querySelectorAll("[data-course-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openCourseUniversitiesModal(btn.dataset.courseModal));
    });

    gridContainer.querySelectorAll("[data-open-enquire]").forEach((btn) => {
      btn.addEventListener("click", () => openEnquireModal(btn.dataset.enquireCourse || ""));
    });

    gridContainer.querySelectorAll("[data-toggle-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleDrawer;
        const drawer = gridContainer.querySelector(`#course-drawer-${id}`);
        if (!drawer) return;
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        btn.setAttribute("aria-expanded", String(!isOpen));
        btn.classList.toggle("is-open", !isOpen);
      });
    });

    gridContainer.querySelectorAll("[data-reset-courses]").forEach((btn) => {
      btn.addEventListener("click", resetAllFilters);
    });
  }

  function bindCategoryEvents() {
    categoryBox?.querySelectorAll("[data-course-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCourseFilter = btn.dataset.courseCategory || "postgraduate";
        showAllCourses = false;
        updateCoursesView(true);
      });
    });
  }

  function bindMoreEvents() {
    if (moreContainer) bindRouteLinks(moreContainer);
  }

  function resetAllFilters() {
    currentCourseFilter = "postgraduate";
    currentCourseUniSlug = "";
    currentCourseQuery = "";
    showAllCourses = false;
    if (searchInput) searchInput.value = "";
    window.history.replaceState({}, "", "/courses");
    updateCoursesView(true);
  }

  function updateCoursesView(animate = true) {
    const activeUni = currentCourseUniSlug ? getUniversityBySlug(currentCourseUniSlug) : null;
    if (heroTitle) {
      heroTitle.innerHTML = activeUni
        ? `Courses at <span>${activeUni.name}</span>`
        : `Find the perfect <span>course</span> for your growth.`;
    }
    if (heroSubtitle) {
      heroSubtitle.textContent = activeUni
        ? `${activeUni.location} · ${activeUni.courseIds.length} accredited programs offered by ${activeUni.fullName}.`
        : "Search, filter by degree level, and compare specializations inline.";
    }

    if (categoryBox) {
      categoryBox.innerHTML = renderCategoryPillsMarkup({
        category: currentCourseFilter,
        universitySlug: currentCourseUniSlug
      });
      // Ensure active category is still valid for selected university
      if (!categoryBox.querySelector(".filter-chip.is-active")) {
        const firstChip = categoryBox.querySelector("[data-course-category]");
        currentCourseFilter = firstChip?.dataset.courseCategory || "postgraduate";
        categoryBox.innerHTML = renderCategoryPillsMarkup({
          category: currentCourseFilter,
          universitySlug: currentCourseUniSlug
        });
      }
      bindCategoryEvents();
    }

    if (summaryBar) {
      summaryBar.innerHTML = renderCoursesResultsSummary({
        category: currentCourseFilter,
        universitySlug: currentCourseUniSlug,
        query: currentCourseQuery,
        showAll: showAllCourses
      });
      summaryBar.querySelectorAll("[data-reset-courses]").forEach((btn) => {
        btn.addEventListener("click", resetAllFilters);
      });
    }

    gridContainer.innerHTML = renderCoursesCardsMarkup({
      category: currentCourseFilter,
      universitySlug: currentCourseUniSlug,
      query: currentCourseQuery,
      showAll: showAllCourses
    });
    bindGridEvents();

    if (moreContainer) {
      moreContainer.innerHTML = renderCoursesMoreMarkup({
        category: currentCourseFilter,
        universitySlug: currentCourseUniSlug,
        query: currentCourseQuery,
        showAll: showAllCourses
      });
      bindMoreEvents();
    }

    if (animate && !reducedMotion) {
      gsap.fromTo(
        gridContainer.querySelectorAll(".course-card-modern, .courses-empty-state"),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.32, stagger: 0.03, ease: "power2.out", clearProps: "transform" }
      );
    }
  }

  let searchTimer = null;
  searchInput?.addEventListener("input", () => {
    currentCourseQuery = searchInput.value;
    showAllCourses = false;
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => updateCoursesView(false), 90);
  });

  bindCategoryEvents();
  bindGridEvents();
  bindMoreEvents();
  summaryBar?.querySelectorAll("[data-reset-courses]").forEach((btn) => {
    btn.addEventListener("click", resetAllFilters);
  });
}

function initCategoryListInteractions() {
  const stack = mainEl.querySelector("#category-list-stack");
  const searchInput = mainEl.querySelector("#category-list-search");
  if (!stack) return;

  const categoryId = searchInput?.dataset.categoryId || "postgraduate";
  const universitySlug = searchInput?.dataset.universitySlug || "";

  function bindRows() {
    bindRouteLinks(stack);

    stack.querySelectorAll("[data-course-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openCourseUniversitiesModal(btn.dataset.courseModal));
    });

    stack.querySelectorAll("[data-open-enquire]").forEach((btn) => {
      btn.addEventListener("click", () => openEnquireModal(btn.dataset.enquireCourse || ""));
    });

    stack.querySelectorAll("[data-toggle-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleDrawer;
        const drawer = stack.querySelector(`#course-drawer-${id}`);
        if (!drawer) return;
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        btn.setAttribute("aria-expanded", String(!isOpen));
        btn.classList.toggle("is-open", !isOpen);
      });
    });

    stack.querySelectorAll("[data-reset-list-search]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        updateList("");
      });
    });
  }

  function updateList(query) {
    stack.innerHTML = renderCoursesListMarkup({ category: categoryId, universitySlug, query });
    bindRows();
  }

  searchInput?.addEventListener("input", (event) => {
    updateList(event.target.value || "");
  });

  bindRows();
}

function attachPageHandlers(pathname) {
  bindRouteLinks(mainEl);

  mainEl.querySelectorAll("[data-open-enquire]").forEach((btn) => {
    btn.addEventListener("click", () => openEnquireModal(btn.dataset.enquireCourse || ""));
  });

  mainEl.querySelectorAll("[data-course-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openCourseUniversitiesModal(btn.dataset.courseModal));
  });

  mainEl.querySelectorAll("[data-testimonial-id]").forEach((btn) => {
    btn.addEventListener("click", () => openTestimonialModal(btn.dataset.testimonialId));
  });

  mainEl.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightboxModal(LIFE_AT_MEGARYSE, Number(btn.dataset.lightboxIndex || 0), "Life at MegaRyse");
    });
  });

  mainEl.querySelectorAll("[data-cert-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightboxModal(
        [{ src: btn.dataset.certSrc, title: btn.dataset.certTitle || "Sample Certificate" }],
        0,
        "Credential Preview"
      );
    });
  });

  mainEl.querySelectorAll("[data-apply-role]").forEach((btn) => {
    btn.addEventListener("click", () => openCareerApplyModal(btn.dataset.applyRole));
  });

  // Home course filter chips
  const homeFilterButtons = mainEl.querySelectorAll("[data-filter]");
  const homeCards = mainEl.querySelectorAll(".subject-card");
  homeFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      homeFilterButtons.forEach((b) => b.classList.remove("is-active"));
      button.classList.add("is-active");
      const filter = button.dataset.filter;
      homeCards.forEach((card) => {
        card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
      });
      ScrollTrigger.refresh();
    });
  });

  // Universities page category filter
  mainEl.querySelectorAll("[data-uni-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentUniCategory = btn.dataset.uniCategory || "all";
      renderCurrentRoute(false);
    });
  });

  // Redesigned interactive Courses page (smooth partial updates, no page flash)
  if (pathname === "/courses") {
    initCoursesInteractions();
  } else if (pathname.startsWith("/courses/")) {
    initCategoryListInteractions();
  }

  // Forms
  mainEl.querySelector("#home-contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    mainEl.querySelector("#home-form-success")?.classList.add("is-visible");
    event.currentTarget.reset();
  });

  mainEl.querySelector("#reference-contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    mainEl.querySelector("#reference-success")?.classList.add("is-visible");
    event.currentTarget.reset();
  });

  if (pathname === "/") {
    initPathfinderQuiz();
  }

  initAnimations(pathname === "/");
}

function renderCurrentRoute(scrollToTop = true) {
  const url = new URL(window.location.href);
  const pathname = url.pathname.replace(/\/$/, "") || "/";
  const uniParam = url.searchParams.get("university");
  const catParam = url.searchParams.get("category");
  if (pathname === "/courses") {
    if (uniParam !== null) currentCourseUniSlug = uniParam;
    if (catParam !== null && ["postgraduate", "undergraduate", "professional"].includes(catParam)) {
      currentCourseFilter = catParam;
    }
  }

  let html = "";
  const courseDetailMatch = pathname.match(/^\/universities\/([^/]+)\/courses\/([^/]+)$/);
  const uniDetailMatch = pathname.match(/^\/universities\/([^/]+)$/);
  const categoryCoursesMatch = pathname.match(/^\/courses\/([^/]+)$/);

  if (pathname === "/") {
    html = renderHomePage();
  } else if (pathname === "/about") {
    html = renderAboutPage();
  } else if (pathname === "/universities") {
    html = renderUniversitiesPage(currentUniCategory);
  } else if (courseDetailMatch) {
    html = renderCourseDetailPage(courseDetailMatch[1], courseDetailMatch[2]);
  } else if (uniDetailMatch) {
    html = renderUniversityDetailPage(uniDetailMatch[1]);
  } else if (categoryCoursesMatch) {
    html = renderCategoryCoursesPage(categoryCoursesMatch[1], {
      universitySlug: uniParam || "",
      searchQuery: ""
    });
  } else if (pathname === "/courses") {
    html = renderCoursesPage({
      selectedCategory: currentCourseFilter,
      universitySlug: currentCourseUniSlug,
      searchQuery: currentCourseQuery,
      showAll: showAllCourses
    });
  } else if (pathname === "/careers") {
    html = renderCareersPage();
  } else if (pathname === "/contact") {
    html = renderContactPage();
  } else {
    html = renderHomePage();
  }

  mainEl.innerHTML = html;
  updateSeo(pathname);
  attachPageHandlers(pathname);

  if (scrollToTop) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
}

export function navigateTo(targetUrl) {
  const current = window.location.pathname + window.location.search;
  if (targetUrl !== current) {
    window.history.pushState({}, "", targetUrl);
  }
  if (targetUrl.startsWith("/courses")) {
    showAllCourses = false;
    if (!targetUrl.includes("university=")) {
      currentCourseUniSlug = "";
    }
  }
  setMobileMenuOpen(false);
  renderCurrentRoute(true);
  window.dispatchEvent(new Event("megaryse:routechange"));
}

window.addEventListener("popstate", () => renderCurrentRoute(true));

// Global header, footer & modal triggers
bindRouteLinks(document.querySelector(".topbar"));
bindRouteLinks(document.querySelector(".site-header"));
bindRouteLinks(mobileDrawer);
bindRouteLinks(document.querySelector("#mega-ticket-footer"));
initTicketFooter();

document.querySelectorAll("[data-open-enquire]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setMobileMenuOpen(false);
    openEnquireModal();
  });
});

navToggle?.addEventListener("click", () => {
  const isOpen = mobileDrawer && !mobileDrawer.hidden && mobileDrawer.classList.contains("is-open");
  setMobileMenuOpen(!isOpen);
});
mobileDrawerClose?.addEventListener("click", () => setMobileMenuOpen(false));
mobileDrawer?.addEventListener("click", (event) => {
  if (event.target === mobileDrawer) setMobileMenuOpen(false);
});

const floatingActions = document.querySelector(".floating-actions");
const scholarshipWrap = document.querySelector("#scholarship-alert-wrap");
const scholarshipBellBtn = document.querySelector("#scholarship-bell-btn");
const scholarshipCloseBtn = document.querySelector("#scholarship-bell-close");

try {
  if (sessionStorage.getItem("megaryse_scholarship_dismissed") === "1") {
    scholarshipWrap?.remove();
  }
} catch {
  // ignore storage errors
}

scholarshipBellBtn?.addEventListener("click", () => {
  openEnquireModal("", { eyebrow: "Scholarship Alert · Free Counselling" });
});

scholarshipCloseBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  try {
    sessionStorage.setItem("megaryse_scholarship_dismissed", "1");
  } catch {
    // ignore storage errors
  }
  if (scholarshipWrap) {
    scholarshipWrap.classList.add("is-removed");
    window.setTimeout(() => scholarshipWrap.remove(), 220);
  }
});

const ticketFooterEl = document.querySelector("#mega-ticket-footer");
if (ticketFooterEl && typeof IntersectionObserver !== "undefined") {
  const footerObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      floatingActions?.classList.toggle("is-footer-hidden", visible);
      document.querySelector("#scholarship-alert-wrap")?.classList.toggle("is-footer-hidden", visible);
    },
    { threshold: 0.2 }
  );
  footerObserver.observe(ticketFooterEl);
}

const scrollTopBtn = document.querySelector("#scroll-top-btn");
window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle("is-visible", window.scrollY > 240);
}, { passive: true });
scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

const cursor = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  if (cursor && !reducedMotion) {
    cursor.style.opacity = "1";
    gsap.to(cursor, { left: event.clientX, top: event.clientY, duration: 0.6, ease: "power2.out", overwrite: true });
  }
}, { passive: true });

renderCurrentRoute(false);
