import {
  SITE_INFO,
  HOME_STATS,
  WHY_CHOOSE_FEATURES,
  COURSES,
  UNIVERSITIES,
  TESTIMONIALS,
  CATEGORY_MAP
} from "../data/megaryseData.js";

const FEATURED_HOME_COURSES = COURSES.slice(0, 6);

function mapCourseFilterCategory(category) {
  if (CATEGORY_MAP.undergraduate.includes(category)) return "undergraduate";
  if (CATEGORY_MAP.postgraduate.includes(category)) return "postgraduate";
  return "professional";
}

export function renderHomePage() {
  return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow hero-eyebrow">${SITE_INFO.heroBadge}</span>
          <h1 class="display hero-title">Your Dream,<br /><span class="accent">Our Team.</span></h1>
          <p class="hero-subtitle">${SITE_INFO.heroSubtitle}</p>
          <div class="hero-actions">
            <a class="button primary" href="/courses" data-route>Explore Programs <span class="arrow">↗</span></a>
            <button class="button secondary" type="button" data-open-enquire>Schedule Consultation <span class="arrow">→</span></button>
          </div>
          <div class="hero-meta">
            <div class="avatar-stack" aria-hidden="true">
              <span class="avatar">UR</span>
              <span class="avatar">VI</span>
              <span class="avatar">AA</span>
              <span class="avatar">+10k</span>
            </div>
            <p><strong>10,000+ professionals upskilled</strong><br />across 7 premier online universities.</p>
          </div>
        </div>
        <div class="hero-art" aria-label="MegaRyse accredited education showcase">
          <div class="hero-edu-stage">
            <div class="hero-edu-card" id="hero-edu-card">
              <div class="hero-edu-top">
                <span class="hero-edu-tag"><i></i> UGC-ENTITLED &amp; NAAC A+</span>
                <span class="hero-edu-badge">2026 BATCH</span>
              </div>

              <div class="hero-edu-media">
                <img src="${SITE_INFO.assets.hero}" alt="Graduation cap, stacked academic books, diploma scroll, and globe representing online degrees" />
                <div class="hero-edu-caption">
                  <strong>Higher Education, Built Around Your Career</strong>
                  <span>Hover to explore pathways &amp; university benefits</span>
                </div>
              </div>

              <div class="hero-edu-links">
                <a class="hero-edu-pill" href="/courses?category=postgraduate" data-route>
                  <span class="pill-main">MBA · MCA · M.Sc</span>
                  <span class="pill-hover">Postgraduate Degrees ↗</span>
                </a>
                <a class="hero-edu-pill" href="/courses?category=professional" data-route>
                  <span class="pill-main">IITD · IIMK Certs</span>
                  <span class="pill-hover">Executive Programs ↗</span>
                </a>
                <a class="hero-edu-pill" href="/courses?category=undergraduate" data-route>
                  <span class="pill-main">BBA · BCA · B.Com</span>
                  <span class="pill-hover">Undergraduate Degrees ↗</span>
                </a>
              </div>
            </div>

            <a class="hero-hover-card is-top-right" href="/universities" data-route>
              <strong class="hhc-title">20+ Top Universities</strong>
              <span class="hhc-default">NAAC A+ Accredited Partners</span>
              <span class="hhc-reveal">VIT · Amity · Manipal · NMIMS ↗</span>
            </a>

            <button type="button" class="hero-hover-card is-bottom-left" data-open-enquire>
              <strong class="hhc-title">0% No-Cost EMI</strong>
              <span class="hhc-default">Flexible Monthly Plans</span>
              <span class="hhc-reveal">Check Scholarship &amp; EMI ↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <div class="ticker" aria-label="MegaRyse highlights">
      <div class="ticker-track">
        <span>UGC-ENTITLED ONLINE DEGREES</span>
        <span>7 PARTNER UNIVERSITIES</span>
        <span>NO-COST EMI &amp; SCHOLARSHIPS</span>
        <span>EXPERT CAREER COUNSELING</span>
        <span>SEAMLESS ADMISSIONS</span>
        <span>UGC-ENTITLED ONLINE DEGREES</span>
        <span>7 PARTNER UNIVERSITIES</span>
      </div>
    </div>

    <section class="section home-metrics-band">
      <div class="container">
        <div class="source-metrics">
          ${HOME_STATS.map((stat) => `
            <div class="reveal">
              <strong>${stat.number}</strong>
              <span>${stat.label}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section explore" id="explore">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">01 / Discover your perfect program</span>
            <h2 class="display">Explore degrees built for <span style="color:var(--purple)">real careers.</span></h2>
          </div>
          <p>Compare accredited online undergraduate, postgraduate, and professional programs across India’s top universities.</p>
        </div>

        <div class="filter-row reveal" role="group" aria-label="Filter programs">
          <button class="filter-chip is-active" data-filter="all" type="button">All programs</button>
          <button class="filter-chip" data-filter="undergraduate" type="button">Undergraduate</button>
          <button class="filter-chip" data-filter="postgraduate" type="button">Postgraduate</button>
        </div>

        <div class="subject-grid">
          ${FEATURED_HOME_COURSES.map((course, idx) => `
            <article class="subject-card reveal tilt-card" data-category="${mapCourseFilterCategory(course.category)}">
              <div class="subject-top">
                <div class="subject-icon">${course.shortName}</div>
                <span class="subject-index">${course.duration.toUpperCase()} · ${course.mode.toUpperCase()}</span>
              </div>
              <div>
                <h3>${course.fullName}</h3>
                <p>${course.description}</p>
              </div>
              <button class="subject-card-cta" type="button" data-course-modal="${course.id}">
                Know more <span class="subject-link" aria-hidden="true">↗</span>
              </button>
            </article>
          `).join("")}
        </div>

        <div class="section-cta-row reveal">
          <a class="button primary" href="/courses" data-route>View All 20+ Courses <span class="arrow">→</span></a>
          <a class="button secondary" href="/universities" data-route>Compare 7 Partner Universities <span class="arrow">↗</span></a>
        </div>
      </div>
    </section>

    <section class="section pathfinder" id="pathfinder">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">02 / Program Pathfinder</span>
            <h2 class="display">A quick quiz. A <span class="accent">tailored</span> degree fit.</h2>
          </div>
          <p>Four quick questions to narrow down whether Management, Tech &amp; Data, Commerce, or Humanities fits your next career move.</p>
        </div>
        <div class="quiz-shell reveal" aria-live="polite">
          <aside class="quiz-intro">
            <span class="eyebrow">Personalized guidance</span>
            <h3>Find the path that fits your life.</h3>
            <p>Whether you are a working professional targeting leadership or a fresh graduate building core skills, start with clarity.</p>
            <div class="quiz-badge"><i></i> Free counselling included</div>
          </aside>
          <div class="quiz-content" id="quiz-content"></div>
        </div>
      </div>
    </section>

    <section class="section resources" id="why-megaryse">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">03 / Why Choose MegaRyse?</span>
            <h2 class="display">Your trusted partner in <span style="color:var(--purple)">academic</span> excellence.</h2>
          </div>
          <p>From university comparison and scholarship guidance to paperwork and post-enrollment coordination, we stay with you.</p>
        </div>

        <div class="resource-grid">
          ${WHY_CHOOSE_FEATURES.map((feat, idx) => `
            <article class="resource-card ${idx === 0 ? "featured" : ""} reveal tilt-card">
              <div class="resource-thumb">
                <img src="${feat.image}" alt="${feat.alt}" loading="lazy" />
              </div>
              <div>
                <div class="resource-type">${feat.id} · ${feat.tag}</div>
                <h3>${feat.title}</h3>
                <p>${feat.description}</p>
                ${feat.link === "/contact"
                  ? `<button type="button" class="inline-text-cta" data-open-enquire>${feat.linkText} ↗</button>`
                  : `<a class="inline-text-cta" href="${feat.link}" data-route>${feat.linkText} ↗</a>`}
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section source-tint" id="partner-universities">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">04 / Our Universities</span>
            <h2 class="display">Leading institutions we <span>partner with.</span></h2>
          </div>
          <p>Accredited online degrees from NAAC A+/A++, UGC-entitled, and globally recognized Indian universities.</p>
        </div>

        <div class="uni-marquee-wrap reveal" aria-label="Partner university logos">
          <div class="uni-marquee-track">
            ${[...UNIVERSITIES, ...UNIVERSITIES].map((uni, i) => `
              <a
                class="uni-marquee-logo"
                href="/courses?university=${uni.slug}"
                data-route
                title="View courses at ${uni.name}"
                aria-label="View courses at ${uni.name}"
                ${i >= UNIVERSITIES.length ? 'tabindex="-1" aria-hidden="true"' : ""}
              >
                <img src="${uni.logo}" alt="${uni.name}" loading="lazy" />
              </a>
            `).join("")}
          </div>
        </div>

        <div class="section-cta-row reveal">
          <a class="button primary" href="/universities" data-route>Explore All 7 Universities <span class="arrow">→</span></a>
          <button class="button secondary" type="button" data-open-enquire>Compare Universities with a Counselor ↗</button>
        </div>
      </div>
    </section>

    <section class="section cta-banner-section">
      <div class="container">
        <div class="cta-banner reveal">
          <img class="cta-banner-bg" src="${SITE_INFO.assets.ctaBg}" alt="" aria-hidden="true" loading="lazy" />
          <div class="cta-banner-overlay" aria-hidden="true"></div>
          <div class="cta-banner-content">
            <span class="eyebrow" style="color:var(--lime)">Admissions Open 2026</span>
            <h2 class="display">Ready to Start Your Journey?</h2>
            <p>Join thousands of successful professionals. Let’s build your future together!</p>
            <div class="hero-actions" style="justify-content:center">
              <button class="button primary" type="button" data-open-enquire>Get Started Today <span class="arrow">↗</span></button>
              <a class="button secondary cta-light-btn" href="/courses" data-route>Browse Programs <span class="arrow">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section stories" id="stories">
      <div class="container">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">05 / Success Stories</span>
            <h2 class="display">Real experiences from our <span style="color:var(--purple)">graduates.</span></h2>
          </div>
          <p>Click any story to read how working professionals achieved promotions, career transitions, and scholarships.</p>
        </div>
        <div class="story-rail story-rail-grid">
          ${TESTIMONIALS.map((t, idx) => `
            <article class="story-card reveal tilt-card">
              <div class="story-top">
                <span>CASE ${t.id}</span>
                <span class="story-stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</span>
              </div>
              <p class="story-quote">“${t.quote}”</p>
              <div class="story-footer">
                <div class="story-person">
                  ${t.image
                    ? `<img class="story-avatar-img" src="${t.image}" alt="${t.name}" loading="lazy" />`
                    : `<span class="story-face" aria-hidden="true">${t.initials}</span>`}
                  <div>
                    <div class="story-name">${t.name}</div>
                    <div class="story-role">${t.role}</div>
                  </div>
                </div>
                <button class="story-read-btn" type="button" data-testimonial-id="${t.id}">Read full story ↗</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section contact" id="contact">
      <div class="container">
        <div class="contact-wrap reveal">
          <div class="contact-copy">
            <span class="eyebrow">06 / Direct Enquiry</span>
            <h2 class="display">Let's take your career to the next level!</h2>
            <p>Tell us your goals. A MegaRyse counselor will compare universities, fees, EMI plans, and scholarships with zero obligation.</p>
            <div class="contact-points">
              <span>${SITE_INFO.location}</span>
              <span><a href="mailto:${SITE_INFO.email}">${SITE_INFO.email}</a></span>
              <span><a href="${SITE_INFO.phoneHref}">${SITE_INFO.phone}</a></span>
            </div>
          </div>
          <form class="contact-form" id="home-contact-form">
            <div class="form-row">
              <div class="field">
                <label for="home-name">Your Name</label>
                <input id="home-name" name="name" placeholder="Enter your full name" required />
              </div>
              <div class="field">
                <label for="home-email">Email *</label>
                <input id="home-email" type="email" name="email" placeholder="you@gmail.com" required />
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="home-phone">Mobile Number *</label>
                <input id="home-phone" type="tel" name="phone" placeholder="+91 98765 43210" required />
              </div>
              <div class="field">
                <label for="home-course">Interested Course *</label>
                <select id="home-course" name="course" required>
                  <option value="">Select Program</option>
                  ${COURSES.map((c) => `<option value="${c.fullName} (${c.shortName})">${c.fullName} (${c.shortName})</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="field">
              <label for="home-message">Message</label>
              <textarea id="home-message" name="message" placeholder="Tell us your current background, preferred university, or questions..."></textarea>
            </div>
            <button class="form-submit" type="submit">Schedule Free Counselling ↗</button>
            <p class="form-note">Direct support via WhatsApp is also available at <a href="${SITE_INFO.whatsappHref}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">${SITE_INFO.whatsappNumber}</a>.</p>
            <div class="form-success" id="home-form-success">Thank you! Your counselling request has been received. Our team will reach out shortly.</div>
          </form>
        </div>
      </div>
    </section>
  `;
}
