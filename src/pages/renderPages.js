import {
  renderCoursesCardsMarkup,
  renderCoursesListMarkup,
  renderCategoryPillsMarkup,
  renderCoursesResultsSummary,
  renderCoursesMoreMarkup,
  getCategorySlug,
  getCategoryFromSlug
} from "./coursesController.js";
import {
  SITE_INFO,
  ABOUT_STORY,
  DIRECTOR_INFO,
  MEGARYSE_EDGE,
  LIFE_AT_MEGARYSE,
  ABOUT_METRICS,
  UNIVERSITIES,
  COURSES,
  COURSE_CATEGORIES,
  CATEGORY_MAP,
  CAREER_BENEFITS,
  CAREER_OPENINGS,
  toCourseSlug,
  getUniversityBySlug,
  getCoursesForUniversity,
  getUniversitiesByCategory,
  getUniversitiesForCourse,
  getUniversityCourseDetail
} from "../data/megaryseData.js";

const shellEyebrow = (label) => `<span class="eyebrow">${label}</span>`;

export function renderAboutPage() {
  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="source-hero-copy">
          ${shellEyebrow("About MegaRyse EduCntr")}
          <h1 class="display">About <span>MegaRyse</span> EduCntr</h1>
          <p>Igniting MBA careers with elite global programs, credible online degrees, and personalized guidance from first conversation to graduation.</p>
        </div>
        <div class="about-team-banner reveal">
          <img src="${SITE_INFO.assets.team}" alt="MegaRyse team at work" />
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container source-two-col">
        <div>
          <span class="eyebrow">Our story</span>
          <h2 class="display">Education that helps people <span>rise higher.</span></h2>
        </div>
        <div class="source-copy">
          ${ABOUT_STORY.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="section source-tint">
      <div class="container director-grid">
        <div class="director-photo-frame reveal">
          <img src="${DIRECTOR_INFO.image}" alt="Director of MegaRyse EduCntr" loading="lazy" />
        </div>
        <div class="director-copy reveal">
          <span class="eyebrow">${DIRECTOR_INFO.eyebrow}</span>
          <h2 class="display">Our <span>Director</span></h2>
          ${DIRECTOR_INFO.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          <blockquote class="director-quote">${DIRECTOR_INFO.quote}</blockquote>
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">What sets us apart</span>
            <h2 class="display">The MegaRyse <span>Edge.</span></h2>
          </div>
          <p>What sets us apart in your journey to career growth—credibility, honest pricing, and support beyond admission.</p>
        </div>
        <div class="edge-card-grid">
          ${MEGARYSE_EDGE.map((item) => `
            <article class="edge-card reveal tilt-card">
              <div class="edge-card-media">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
                <span class="edge-badge">${item.num}</span>
              </div>
              <div class="edge-card-body">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section source-tint" aria-labelledby="life-heading">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">Culture &amp; team</span>
            <h2 class="display" id="life-heading">Life at <span>MegaRyse.</span></h2>
          </div>
          <p>Behind every learner success is a passionate team—counselling, onboarding, and supporting students with care every day.</p>
        </div>
        <div class="life-gallery-grid">
          ${LIFE_AT_MEGARYSE.map((photo, index) => `
            <button type="button" class="life-gallery-item ${photo.orientation === "landscape" ? "is-landscape" : "is-portrait"} reveal" data-lightbox-index="${index}" aria-label="View photo ${photo.id}: ${photo.caption}">
              <img src="${photo.src}" alt="Life at MegaRyse — ${photo.caption}" loading="lazy" />
              <span class="life-caption">${photo.caption}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        <div class="source-metrics">
          ${ABOUT_METRICS.map((m) => `
            <div class="reveal">
              <strong>${m.number}</strong>
              <span>${m.label}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderUniversitiesPage(selectedCategory = "all") {
  const filtered = getUniversitiesByCategory(selectedCategory);
  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="source-hero-copy">
          ${shellEyebrow("Associated institutions")}
          <h1 class="display">Our associated <span>universities.</span></h1>
          <p>Partner with top-tier institutions across undergraduate, postgraduate, and professional learning streams.</p>
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        <div class="filter-row source-pills" role="group" aria-label="Filter universities by program stream">
          ${[{ id: "all", label: "All" }, ...COURSE_CATEGORIES].map((cat) => `
            <button type="button" class="filter-chip ${selectedCategory === cat.id ? "is-active" : ""}" data-uni-category="${cat.id}">${cat.label}</button>
          `).join("")}
        </div>

        <div class="university-showcase-list">
          ${filtered.map((uni, i) => {
            const uniCourses = getCoursesForUniversity(uni);
            const visibleCourses = uniCourses.slice(0, 5);
            const extraCount = uniCourses.length - visibleCourses.length;
            return `
              <article class="uni-showcase-card reveal tilt-card">
                <div class="uni-showcase-media">
                  <span class="uni-showcase-rank">0${i + 1}</span>
                  <img src="${uni.logo}" alt="${uni.name} logo" loading="lazy" />
                </div>

                <div class="uni-showcase-body">
                  <div class="uni-showcase-meta">
                    <span class="uni-meta-loc">Accredited Partner · ${uni.location}</span>
                    ${uni.admissionStatus ? `<span class="status-pill">Admissions ${uni.admissionStatus}</span>` : `<span class="uni-count-pill">${uniCourses.length} Online Programs</span>`}
                  </div>
                  <h3>${uni.name}</h3>
                  <p>${uni.summary}</p>
                  <div class="uni-degree-chips" aria-label="Offered programs">
                    ${visibleCourses.map((c) => `
                      <a class="uni-degree-chip" href="/universities/${uni.slug}/courses/${toCourseSlug(c.shortName)}" data-route>${c.shortName}</a>
                    `).join("")}
                    ${extraCount > 0 ? `<a class="uni-degree-chip is-more" href="/courses?university=${uni.slug}" data-route>+${extraCount} more</a>` : ""}
                  </div>
                </div>

                <div class="uni-showcase-actions">
                  <a class="button primary uni-btn-main" href="/universities/${uni.slug}" data-route>University Profile <span class="arrow">→</span></a>
                  <a class="button secondary uni-btn-sub" href="/courses?university=${uni.slug}" data-route>View ${uniCourses.length} Courses ↗</a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderUniversityDetailPage(slug) {
  const uni = getUniversityBySlug(slug);
  if (!uni) {
    return `
      <section class="source-page source-hero">
        <div class="container">
          <div class="source-hero-copy">
            ${shellEyebrow("University not found")}
            <h1 class="display">Institution <span>not found.</span></h1>
            <p>We couldn't find that partner university. Explore all 7 partner universities below.</p>
            <div class="hero-actions" style="margin-top:24px">
              <a class="button primary" href="/universities" data-route>← Back to Universities</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  const courses = getCoursesForUniversity(uni);
  const grouped = courses.reduce((acc, course) => {
    if (!acc[course.category]) acc[course.category] = [];
    acc[course.category].push(course);
    return acc;
  }, {});

  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="back-link-row">
          <a class="back-pill" href="/universities" data-route>← Back to Universities</a>
        </div>
        <div class="uni-detail-hero">
          <div class="uni-detail-logo-wrap">
            <img src="${uni.logo}" alt="${uni.fullName} logo" />
          </div>
          <div class="source-hero-copy">
            ${shellEyebrow(`Partner University · ${uni.location}`)}
            <h1 class="display">${uni.fullName}</h1>
            <p>${uni.summary}</p>
            <div class="uni-badges-row">
              ${uni.admissionStatus ? `<span class="status-pill">Admissions ${uni.admissionStatus}</span>` : ""}
              ${uni.benefits?.emi ? `<span class="benefit-pill">${uni.benefits.emi}</span>` : `<span class="benefit-pill">No-cost EMI available</span>`}
              <span class="benefit-pill">${courses.length} Online Programs</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        ${uni.benefits?.scholarships?.length ? `
          <div class="scholarship-banner reveal">
            <div>
              <span class="eyebrow">Scholarships available</span>
              <h3>Special scholarship benefits for eligible learners</h3>
            </div>
            <div class="scholarship-chips">
              ${uni.benefits.scholarships.map((s) => `<span class="spec-chip">${s}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="section-heading reveal" style="margin-top:16px">
          <div>
            <span class="eyebrow">Programs offered</span>
            <h2 class="display">Choose a program at <span>${uni.name}.</span></h2>
          </div>
          <p>Select any program below to view full syllabus overview, eligibility criteria, financing options, and specializations.</p>
        </div>

        <div class="uni-grouped-courses">
          ${Object.entries(grouped).map(([category, list]) => `
            <div class="uni-category-block reveal">
              <h3 class="uni-category-title">${category}</h3>
              <div class="course-list">
                ${list.map((course, idx) => {
                  const courseSlug = toCourseSlug(course.shortName);
                  const detail = getUniversityCourseDetail(uni.slug, courseSlug);
                  return `
                    <article class="course-row">
                      <div class="course-symbol">${course.shortName}</div>
                      <div>
                        <span class="eyebrow">0${idx + 1} / ${detail?.duration || course.duration} · ${detail?.mode || course.mode}</span>
                        <h3>${detail?.heroTitle || course.fullName} <small>(${course.shortName})</small></h3>
                        <p>${detail?.overview || course.description}</p>
                        ${(detail?.specializations || course.specializations)?.length ? `
                          <div class="course-spec">
                            <b>Specializations</b>
                            <span>${(detail?.specializations || course.specializations).slice(0, 6).join(" · ")}</span>
                          </div>
                        ` : ""}
                      </div>
                      <a class="subject-link" href="/universities/${uni.slug}/courses/${courseSlug}" data-route>View details ↗</a>
                    </article>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <div class="section-cta-row reveal">
          <a class="button primary" href="/courses?university=${uni.slug}" data-route>Browse All ${uni.name} Courses →</a>
          <button class="button secondary" type="button" data-open-enquire>Enquire for ${uni.name} ↗</button>
        </div>
      </div>
    </section>
  `;
}

export function renderCategoryCoursesPage(categorySlug, { universitySlug = "", searchQuery = "" } = {}) {
  const category = getCategoryFromSlug(categorySlug) || COURSE_CATEGORIES[0];
  const activeUni = universitySlug ? getUniversityBySlug(universitySlug) : null;
  const baseCourses = activeUni
    ? getCoursesForUniversity(activeUni)
    : COURSES.filter((c) => getUniversitiesForCourse(c.id).length > 0 || Boolean(c.school));
  const totalInCategory = baseCourses.filter((c) => (CATEGORY_MAP[category.id] || []).includes(c.category)).length;

  return `
    <section class="source-page source-hero courses-hero-compact">
      <div class="container">
        <div class="source-hero-copy">
          <a href="/courses" data-route class="back-link">← Back to Courses</a>
          ${shellEyebrow(activeUni ? `${activeUni.name} / ${category.label}` : `Courses / ${category.label}`)}
          <h1 class="display">All <span>${category.label}</span> Programs</h1>
          <p>${totalInCategory} ${totalInCategory === 1 ? "program" : "programs"} listed${activeUni ? ` at ${activeUni.fullName}` : " across our partner universities and institutes"}. Browse in list view and expand any row for quick details.</p>
        </div>
      </div>
    </section>

    <section class="section source-section courses-catalog-section">
      <div class="container">
        <div class="courses-control-panel courses-list-controls">
          <div class="courses-search-row">
            <div class="courses-search-box">
              <span class="search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                id="category-list-search"
                data-category-id="${category.id}"
                data-university-slug="${universitySlug}"
                value="${searchQuery.replace(/"/g, "&quot;")}"
                placeholder="Search ${category.label.toLowerCase()} programs, specializations, or universities..."
                autocomplete="off"
              />
            </div>
            <button type="button" class="button primary" data-open-enquire>Free Counseling ↗</button>
          </div>

          <div class="filter-row source-pills category-switch-links" role="navigation" aria-label="Switch program category">
            ${COURSE_CATEGORIES.map((cat) => {
              const slug = getCategorySlug(cat.id);
              const href = universitySlug ? `/courses/${slug}?university=${encodeURIComponent(universitySlug)}` : `/courses/${slug}`;
              const count = baseCourses.filter((c) => (CATEGORY_MAP[cat.id] || []).includes(c.category)).length;
              return `
                <a href="${href}" data-route class="filter-chip ${cat.id === category.id ? "is-active" : ""}">
                  ${cat.label} <span class="chip-count">${count}</span>
                </a>
              `;
            }).join("")}
          </div>
        </div>

        <div class="course-list-stack" id="category-list-stack">
          ${renderCoursesListMarkup({ category: category.id, universitySlug, query: searchQuery })}
        </div>
      </div>
    </section>
  `;
}

export function renderCoursesPage({ selectedCategory = "postgraduate", universitySlug = "", searchQuery = "", showAll = false } = {}) {
  const activeUni = universitySlug ? getUniversityBySlug(universitySlug) : null;
  const totalCount = activeUni ? getCoursesForUniversity(activeUni).length : COURSES.filter((c) => getUniversitiesForCourse(c.id).length > 0).length;

  return `
    <section class="source-page source-hero courses-hero-compact">
      <div class="container">
        <div class="source-hero-copy">
          ${shellEyebrow(activeUni ? `${activeUni.name} / Online Programs` : "Online Courses & Programs")}
          <h1 class="display" id="courses-hero-title">${activeUni ? `Courses at <span>${activeUni.name}</span>` : `Find the perfect <span>course</span> for your growth.`}</h1>
          <p id="courses-hero-subtitle">${activeUni ? `${activeUni.location} · ${totalCount} accredited programs offered by ${activeUni.fullName}.` : "Search, filter by degree level, and compare specializations inline."}</p>
        </div>
      </div>
    </section>

    <section class="section source-section courses-catalog-section">
      <div class="container">
        <div class="courses-control-panel">
          <div class="courses-search-row">
            <div class="courses-search-box">
              <span class="search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                id="courses-search-input"
                value="${searchQuery.replace(/"/g, "&quot;")}"
                placeholder="Search by degree, skill, specialization, or university (e.g. MBA, AI, ACCA, NMIMS)..."
                aria-label="Search courses"
                autocomplete="off"
              />
            </div>
            <button type="button" class="button primary" data-open-enquire>Get Free Course Advice ↗</button>
          </div>

          <div class="courses-filter-group">
            <span class="filter-group-label">Program Level</span>
            <div class="filter-row source-pills" id="courses-category-pills" role="group" aria-label="Filter courses by category">
              ${renderCategoryPillsMarkup({ category: selectedCategory, universitySlug })}
            </div>
          </div>
        </div>

        <div class="courses-results-bar" id="courses-results-bar">
          ${renderCoursesResultsSummary({ category: selectedCategory, universitySlug, query: searchQuery, showAll })}
        </div>

        <div class="courses-grid-modern" id="courses-grid-container">
          ${renderCoursesCardsMarkup({ category: selectedCategory, universitySlug, query: searchQuery, showAll })}
        </div>

        <div id="courses-more-container">
          ${renderCoursesMoreMarkup({ category: selectedCategory, universitySlug, query: searchQuery, showAll })}
        </div>
      </div>
    </section>
  `;
}

export function renderCourseDetailPage(universitySlug, courseSlug) {
  const uni = getUniversityBySlug(universitySlug);
  const baseCourse = COURSES.find((c) => toCourseSlug(c.shortName) === courseSlug)
    || (courseSlug.startsWith("bba-") ? COURSES.find((c) => c.shortName === "BBA") : null);
  const detail = getUniversityCourseDetail(universitySlug, courseSlug);

  if (!uni || (!baseCourse && !detail)) {
    return `
      <section class="source-page source-hero">
        <div class="container">
          <div class="source-hero-copy">
            ${shellEyebrow("Program not found")}
            <h1 class="display">Course details <span>not found.</span></h1>
            <p>Browse our full directory of courses and partner universities to view program details.</p>
            <div class="hero-actions" style="margin-top:24px">
              <a class="button primary" href="/courses" data-route>← Back to Courses</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  const title = detail?.heroTitle || `${baseCourse.fullName} (${baseCourse.shortName})`;
  const mode = detail?.mode || baseCourse?.mode || "Online";
  const duration = detail?.duration || baseCourse?.duration || "Flexible";
  const overview = detail?.overview || baseCourse?.description || "";
  const highlights = detail?.highlights || [];
  const specializations = detail?.specializations || baseCourse?.specializations || [];
  const eligibility = detail?.eligibility || [];
  const fees = detail?.fees || null;
  const scholarships = detail?.scholarships || [];
  const careers = baseCourse?.careerPaths || [];
  const certificates = detail?.certificates || [];
  const subTracks = detail?.subTracks || [];

  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="back-link-row">
          <a class="back-pill" href="/courses?university=${uni.slug}" data-route>← Back to ${uni.name} Courses</a>
          <a class="back-pill" href="/universities/${uni.slug}" data-route>View University Profile ↗</a>
        </div>
        <div class="source-hero-copy">
          ${shellEyebrow(`${uni.fullName} · ${mode}`)}
          <h1 class="display">${title}</h1>
          <p>${overview}</p>
          <div class="hero-actions" style="margin-top:28px">
            <button class="button primary" type="button" data-open-enquire data-enquire-course="${baseCourse?.fullName ? `${baseCourse.fullName} (${baseCourse.shortName})` : title}">Apply Now / Free Counselling ↗</button>
            <a class="button secondary" href="/contact" data-route>Talk to Admission Advisor →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        <div class="glance-grid reveal">
          <div class="glance-card">
            <span>University</span>
            <strong>${uni.name}</strong>
          </div>
          <div class="glance-card">
            <span>Programme</span>
            <strong>${title}</strong>
          </div>
          <div class="glance-card">
            <span>Mode</span>
            <strong>${mode}</strong>
          </div>
          <div class="glance-card">
            <span>Duration</span>
            <strong>${duration}</strong>
          </div>
        </div>

        ${subTracks.length ? `
          <div class="subtracks-box reveal">
            <h3>Available NMIMS BBA Elective Tracks</h3>
            <div class="subtracks-links">
              ${subTracks.map((t) => `<a class="button secondary" href="/universities/${uni.slug}/courses/${t.slug}" data-route>${t.label} ↗</a>`).join("")}
            </div>
          </div>
        ` : ""}

        ${highlights.length ? `
          <div class="detail-block reveal">
            <span class="eyebrow">Key advantages</span>
            <h2 class="display">Programme <span>Highlights</span></h2>
            <div class="highlights-grid">
              ${highlights.map((item, i) => `
                <div class="highlight-item">
                  <b>0${i + 1}</b>
                  <p>${item}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${specializations.length ? `
          <div class="detail-block reveal">
            <span class="eyebrow">Focus areas</span>
            <h2 class="display">Specializations &amp; <span>Electives</span></h2>
            <div class="spec-chips-wrap">
              ${specializations.map((sp) => `<span class="spec-chip">${sp}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${careers.length ? `
          <div class="detail-block reveal">
            <span class="eyebrow">Outcomes</span>
            <h2 class="display">Career <span>Pathways</span></h2>
            <div class="spec-chips-wrap">
              ${careers.map((cp) => `<span class="spec-chip career-chip">${cp}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="admissions-panel reveal">
          <div class="admissions-header">
            <div>
              <span class="eyebrow" style="color:var(--lime)">Admissions &amp; Financing</span>
              <h2 class="display" style="color:var(--paper)">Programme Structure &amp; <span>Admissions</span></h2>
            </div>
            <div class="uni-badges-row">
              <span class="benefit-pill">Duration: ${duration}</span>
              <span class="benefit-pill">Mode: ${mode}</span>
            </div>
          </div>

          <div class="admissions-grid">
            <div class="admissions-col">
              <h3>Eligibility Criteria</h3>
              ${eligibility.length
                ? `<ul class="eligibility-list">${eligibility.map((e) => `<li>${e}</li>`).join("")}</ul>`
                : `<p>Contact our counselors for university-specific eligibility criteria and AIU equivalence support.</p>`}

              ${scholarships.length ? `
                <h3 style="margin-top:24px">Scholarships Available</h3>
                <div class="spec-chips-wrap">
                  ${scholarships.map((s) => `<span class="spec-chip">${s}</span>`).join("")}
                </div>
              ` : ""}
            </div>

            <div class="admissions-col">
              <h3>Financing &amp; Admissions Support</h3>
              ${fees?.paymentModes ? `
                <div class="fee-cards">
                  <div class="fee-card"><span>Financing &amp; EMI</span><strong>${fees.paymentModes}</strong></div>
                </div>
              ` : `<p>Speak with our admissions team for personalized programme guidance, scholarships, and no-cost EMI plans.</p>`}
              <div style="margin-top:20px">
                <button class="button primary" type="button" data-open-enquire data-enquire-course="${baseCourse?.fullName ? `${baseCourse.fullName} (${baseCourse.shortName})` : title}">Apply with MegaRyse Support ↗</button>
              </div>
            </div>
          </div>
        </div>

        ${certificates.length ? `
          <div class="detail-block credential-block reveal">
            <span class="eyebrow">Your credential</span>
            <h2 class="display">Sample Degree <span>Certificate</span></h2>
            <p>Official certification awarded on successful completion of the programme. Click to view full screen.</p>
            <div class="certificate-grid">
              ${certificates.map((cert) => `
                <div class="certificate-card">
                  <div>
                    <h3>${cert.title}</h3>
                    <p>${cert.caption}</p>
                  </div>
                  <button type="button" class="certificate-preview-btn" data-cert-src="${cert.image}" data-cert-title="${cert.title}">
                    <img src="${cert.image}" alt="${cert.title}" loading="lazy" />
                    <span>Click to zoom ↗</span>
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    </section>
  `;
}

export function renderCareersPage() {
  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="source-hero-copy">
          ${shellEyebrow("Careers at MegaRyse EduCntr")}
          <h1 class="display">Build your career with <span>MegaRyse</span> EduCntr.</h1>
          <p>At MegaRyse EduCntr, we’re driven by one mission: empowering students and professionals to achieve their career aspirations. If you’re seeking a fast-growing, purpose-driven workplace where your ideas matter and your impact is visible, you’ll feel right at home with us.</p>
        </div>
      </div>
    </section>

    <section class="section source-tint">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">Why work with us?</span>
            <h2 class="display">Join a team making a <span>real difference.</span></h2>
          </div>
          <p>Behind every learner success is counselling, onboarding, and relentless support from a passionate team.</p>
        </div>
        <div class="subject-grid">
          ${CAREER_BENEFITS.map((b) => `
            <article class="subject-card reveal tilt-card">
              <div class="subject-top">
                <div class="subject-icon">${b.tag.slice(0, 2)}</div>
                <span class="subject-index">${b.tag}</span>
              </div>
              <div>
                <h3>${b.title}</h3>
                <p>${b.description}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">Current openings</span>
            <h2 class="display">Explore <span>open roles.</span></h2>
          </div>
          <p>Apply directly to join our teams across Bangalore, Mumbai, and remote student services.</p>
        </div>

        <div class="course-list">
          ${CAREER_OPENINGS.map((job, idx) => `
            <article class="course-row reveal">
              <div class="course-symbol">0${idx + 1}</div>
              <div>
                <span class="eyebrow">${job.department} · ${job.type}</span>
                <h3>${job.title}</h3>
                <p>${job.description}</p>
                <div class="course-spec">
                  <b>Location</b>
                  <span>${job.location}</span>
                  <b>Department</b>
                  <span>${job.department}</span>
                  <b>Type</b>
                  <span>${job.type}</span>
                </div>
              </div>
              <button class="subject-link" type="button" data-apply-role="${job.title}">Apply Now ↗</button>
            </article>
          `).join("")}
        </div>

        <div class="career-callout reveal">
          <h3>Don't see a role that fits? We're always looking for talented individuals!</h3>
          <p>Send us your resume, and we'll get in touch.</p>
          <div class="career-callout-links">
            <a class="button primary" href="mailto:${SITE_INFO.hrEmail}">Email ${SITE_INFO.hrEmail} ↗</a>
            <a class="button secondary" href="${SITE_INFO.phoneHref}">Call ${SITE_INFO.phone}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderContactPage() {
  const countries = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Singapore",
    "India",
    "Other"
  ];
  const intakes = ["Fall 2026", "Spring 2027", "Fall 2027", "Not Sure Yet"];

  return `
    <section class="source-page source-hero">
      <div class="container">
        <div class="source-hero-copy">
          ${shellEyebrow("Contact MegaRyse")}
          <h1 class="display">Get in <span>touch!</span></h1>
          <p>Let's take your career to the next level! Reach out for program counselling, university comparisons, fee transparency, and scholarship guidance.</p>
        </div>
      </div>
    </section>

    <section class="section source-section">
      <div class="container contact-layout">
        <div class="source-contact-card reveal">
          <span class="eyebrow">Direct enquiry</span>
          <h2 class="display">Talk to a real counselor.</h2>
          <div class="contact-detail">
            <b>Location</b>
            <span>${SITE_INFO.location}</span>
          </div>
          <div class="contact-detail">
            <b>Email</b>
            <a href="mailto:${SITE_INFO.email}">${SITE_INFO.email}</a>
          </div>
          <div class="contact-detail">
            <b>Contact Number</b>
            <a href="${SITE_INFO.phoneHref}">${SITE_INFO.phone}</a>
          </div>
          <div class="contact-detail">
            <b>WhatsApp Direct Enquiry</b>
            <a href="${SITE_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer">${SITE_INFO.whatsappNumber} ↗</a>
          </div>
        </div>

        <form class="contact-form reveal" id="reference-contact-form">
          <div class="form-row">
            <div class="field">
              <label for="ref-name">Name *</label>
              <input id="ref-name" placeholder="Enter your name" required />
            </div>
            <div class="field">
              <label for="ref-email">Email *</label>
              <input id="ref-email" type="email" placeholder="Enter your email" required />
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="ref-mobile">Mobile Number *</label>
              <input id="ref-mobile" type="tel" placeholder="Enter your mobile number" required />
            </div>
            <div class="field">
              <label for="ref-country">Preferred Country *</label>
              <select id="ref-country" required>
                <option value="">Select Country</option>
                ${countries.map((c) => `<option value="${c}">${c}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="field">
            <label for="ref-intake">Preferred Intake *</label>
            <select id="ref-intake" required>
              <option value="">Select Intake</option>
              ${intakes.map((i) => `<option value="${i}">${i}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="ref-message">Message *</label>
            <textarea id="ref-message" placeholder="Enter your message" required></textarea>
          </div>
          <button class="form-submit" type="submit">Send Message ↗</button>
          <div class="form-success" id="reference-success">Thank You! We've received your enquiry and will get back to you soon.</div>
        </form>
      </div>
    </section>
  `;
}
