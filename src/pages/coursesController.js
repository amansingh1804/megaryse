import {
  UNIVERSITIES,
  COURSES,
  COURSE_CATEGORIES,
  CATEGORY_MAP,
  toCourseSlug,
  getUniversityBySlug,
  getCoursesForUniversity,
  getUniversitiesForCourse,
  getUniversityCourseDetail
} from "../data/megaryseData.js";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getFilteredCourses({ category, universitySlug, query }) {
  const activeUni = universitySlug ? getUniversityBySlug(universitySlug) : null;
  const baseCourses = activeUni
    ? getCoursesForUniversity(activeUni)
    : COURSES.filter((c) => getUniversitiesForCourse(c.id).length > 0 || Boolean(c.school));

  const byCategory = category === "all"
    ? baseCourses
    : baseCourses.filter((c) => (CATEGORY_MAP[category] || []).includes(c.category));

  const q = query.trim().toLowerCase();
  if (!q) return { activeUni, baseCourses, list: byCategory };

  const list = byCategory.filter((c) => {
    const slug = toCourseSlug(c.shortName);
    const detail = activeUni ? getUniversityCourseDetail(activeUni.slug, slug) : null;
    const specs = (detail?.specializations || c.specializations || []).join(" ");
    const careers = (c.careerPaths || []).join(" ");
    const unis = getUniversitiesForCourse(c.id).map((u) => u.name).join(" ");
    const haystack = `${c.shortName} ${c.school || ""} ${c.fullName} ${c.category} ${c.description} ${specs} ${careers} ${unis}`.toLowerCase();
    return haystack.includes(q);
  });

  return { activeUni, baseCourses, list };
}

export const DEFAULT_COURSES_LIMIT = 3;

export function renderCoursesCardsMarkup({ category = "all", universitySlug = "", query = "", showAll = false }) {
  const { activeUni, list } = getFilteredCourses({ category, universitySlug, query });

  if (!list.length) {
    return `
      <div class="courses-empty-state">
        <span class="eyebrow">No matching programs</span>
        <h3>We couldn’t find any courses matching your filter.</h3>
        <p>Try clearing your search term or switching back to all partner universities.</p>
        <button type="button" class="button primary" data-reset-courses>Reset all filters ↺</button>
      </div>
    `;
  }

  const visibleList = showAll ? list : list.slice(0, DEFAULT_COURSES_LIMIT);

  return visibleList.map((course, idx) => {
    const slug = toCourseSlug(course.shortName);
    const detail = activeUni ? getUniversityCourseDetail(activeUni.slug, slug) : null;
    const offeringUnis = getUniversitiesForCourse(course.id);
    const specs = detail?.specializations?.length ? detail.specializations : course.specializations;
    const duration = detail?.duration || course.duration;
    const mode = detail?.mode || course.mode;
    const overview = detail?.overview || course.description;
    const shortOverview = overview.length > 175 ? `${overview.slice(0, 172).trim()}...` : overview;
    const isExecCert = Boolean(course.school) && offeringUnis.length === 0;

    return `
      <article class="course-card-modern" data-course-card style="--card-i:${idx}">
        <div class="course-card-top">
          <div class="course-badge-pill">${escapeHtml(course.shortName)}</div>
          <div class="course-meta-pills">
            ${course.school ? `<span>${escapeHtml(course.school)}</span>` : ""}
            <span>${escapeHtml(course.programFee ? course.programFee : duration)}</span>
            ${!course.school ? `<span>${escapeHtml(mode)}</span>` : ""}
          </div>
        </div>

        <div class="course-card-body">
          <span class="course-category-label">${escapeHtml(course.school ? `${course.school} · ${course.mode}` : course.category)}</span>
          <h3>${escapeHtml(course.fullName)}</h3>
          <p class="course-card-desc">${escapeHtml(shortOverview)}</p>

          ${specs?.length ? `
            <div class="course-card-specs">
              ${specs.slice(0, 4).map((sp) => `<span class="mini-spec-chip">${escapeHtml(sp)}</span>`).join("")}
              ${specs.length > 4 ? `<span class="mini-spec-chip is-more">+${specs.length - 4} more</span>` : ""}
            </div>
          ` : ""}
        </div>

        <div class="course-card-actions">
          <button type="button" class="quick-compare-btn" data-toggle-drawer="${course.id}" aria-expanded="false">
            <span>${isExecCert ? "Fee &amp; intake details" : activeUni ? "Quick fees &amp; eligibility" : `Compare ${offeringUnis.length} ${offeringUnis.length === 1 ? "university" : "universities"}`}</span>
            <em aria-hidden="true">▾</em>
          </button>

          ${isExecCert
            ? `<button type="button" class="course-primary-link" data-open-enquire data-enquire-course="${escapeHtml(`${course.school} — ${course.fullName}`)}">${escapeHtml(course.brochureLabel || "Get Brochure")} ↗</button>`
            : activeUni
              ? `<a class="course-primary-link" href="/universities/${activeUni.slug}/courses/${slug}" data-route>Full details ↗</a>`
              : `<button type="button" class="course-primary-link" data-course-modal="${course.id}">Select university ↗</button>`}
        </div>

        <div class="course-quick-drawer" id="course-drawer-${course.id}" hidden>
          <div class="course-quick-drawer-inner">
            ${isExecCert ? `
              <div class="quick-uni-snapshot">
                <div><span>School</span><strong>${escapeHtml(course.school)}</strong></div>
                <div><span>Program Fee</span><strong>${escapeHtml(course.programFee || "Contact counselor")}</strong></div>
                <div><span>Frequency</span><strong>${escapeHtml(course.frequency || "2x / year")}</strong></div>
              </div>
              <div class="quick-drawer-footer">
                <button type="button" class="button primary" data-open-enquire data-enquire-course="${escapeHtml(`${course.school} — ${course.fullName} (${course.brochureLabel || "Brochure Request"})`)}">Request ${escapeHtml(course.brochureLabel || "Brochure")} ↗</button>
              </div>
            ` : activeUni && detail ? `
              <div class="quick-uni-snapshot">
                <div><span>Total Fee</span><strong>${escapeHtml(detail.fees?.totalFee || "Contact counselor")}</strong></div>
                <div><span>Application Fee</span><strong>${escapeHtml(detail.fees?.applicationFee || "—")}</strong></div>
                <div><span>Financing</span><strong>${escapeHtml(detail.fees?.paymentModes || "No-cost EMI available")}</strong></div>
              </div>
              ${detail.eligibility?.length ? `<p class="quick-elig"><strong>Eligibility:</strong> ${escapeHtml(detail.eligibility[0])}</p>` : ""}
              <div class="quick-drawer-footer">
                <a class="button primary" href="/universities/${activeUni.slug}/courses/${slug}" data-route>Open Full Syllabus &amp; Fees ↗</a>
                <button type="button" class="button secondary" data-open-enquire data-enquire-course="${escapeHtml(`${course.fullName} (${course.shortName})`)}">Enquire Now</button>
              </div>
            ` : `
              <div class="quick-uni-list">
                ${offeringUnis.map((u) => {
                  const uDetail = getUniversityCourseDetail(u.slug, slug);
                  return `
                    <a class="quick-uni-row" href="/universities/${u.slug}/courses/${slug}" data-route>
                      <img src="${u.logo}" alt="${escapeHtml(u.name)}" loading="lazy" />
                      <div>
                        <strong>${escapeHtml(u.name)}</strong>
                        <span>${escapeHtml(uDetail?.fees?.totalFee || uDetail?.duration || course.duration)}</span>
                      </div>
                      <em>View →</em>
                    </a>
                  `;
                }).join("")}
              </div>
            `}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

export function renderCategoryPillsMarkup({ category = "all", universitySlug = "" }) {
  const activeUni = universitySlug ? getUniversityBySlug(universitySlug) : null;
  const baseCourses = activeUni
    ? getCoursesForUniversity(activeUni)
    : COURSES.filter((c) => getUniversitiesForCourse(c.id).length > 0 || Boolean(c.school));

  return COURSE_CATEGORIES.map((cat) => {
    const count = cat.id === "all"
      ? baseCourses.length
      : baseCourses.filter((c) => (CATEGORY_MAP[cat.id] || []).includes(c.category)).length;
    if (activeUni && cat.id !== "all" && count === 0) return "";
    return `
      <button type="button" class="filter-chip ${category === cat.id ? "is-active" : ""}" data-course-category="${cat.id}">
        ${escapeHtml(cat.label)} <span class="chip-count">${count}</span>
      </button>
    `;
  }).join("");
}

export function renderCoursesResultsSummary({ category = "all", universitySlug = "", query = "", showAll = false }) {
  const { activeUni, list } = getFilteredCourses({ category, universitySlug, query });
  const visibleCount = showAll ? list.length : Math.min(list.length, DEFAULT_COURSES_LIMIT);
  const hasActiveFilter = category !== "all" || Boolean(universitySlug) || Boolean(query.trim());

  return `
    <div class="results-summary-left">
      <strong>Showing ${visibleCount} of ${list.length} programs</strong>
      ${activeUni ? `<span class="active-filter-tag">University: ${escapeHtml(activeUni.name)}</span>` : ""}
      ${query.trim() ? `<span class="active-filter-tag">Search: “${escapeHtml(query.trim())}”</span>` : ""}
    </div>
    ${hasActiveFilter ? `<button type="button" class="clear-filters-btn" data-reset-courses>Clear filters ×</button>` : ""}
  `;
}

export function renderCoursesMoreMarkup({ category = "all", universitySlug = "", query = "", showAll = false }) {
  const { list } = getFilteredCourses({ category, universitySlug, query });
  if (list.length <= DEFAULT_COURSES_LIMIT) return "";

  const remaining = list.length - DEFAULT_COURSES_LIMIT;
  return `
    <div class="courses-more-wrap">
      <button type="button" class="button courses-view-more-btn" data-toggle-more-courses aria-expanded="${showAll ? "true" : "false"}">
        ${showAll ? "Show fewer programs ▴" : `View more (${remaining} more) ▾`}
      </button>
    </div>
  `;
}

export function renderUniversityFilterPills(universitySlug = "") {
  return `
    <button type="button" class="uni-pill uni-pill-all ${!universitySlug ? "is-active" : ""}" data-uni-pill="">
      All Universities
    </button>
    ${UNIVERSITIES.map((u) => `
      <button
        type="button"
        class="uni-pill uni-pill-logo ${universitySlug === u.slug ? "is-active" : ""}"
        data-uni-pill="${u.slug}"
        aria-label="${escapeHtml(u.name)}"
        aria-pressed="${universitySlug === u.slug ? "true" : "false"}"
        title="${escapeHtml(u.name)}"
      >
        <img src="${u.logo}" alt="${escapeHtml(u.name)}" />
      </button>
    `).join("")}
  `;
}
