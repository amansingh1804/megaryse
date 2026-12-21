export const SITE_INFO = {
  brandName: "MegaRyse EduCntr",
  shortName: "MegaRyse",
  tagline: "Empowering ambitious professionals with UGC-entitled online degrees and career mentorship.",
  heroBadge: "Online Degree Advisory",
  heroTitle: "Your Dream, Our Team.",
  heroSubtitle: "Accredited online degrees with 1-on-1 guidance and zero-cost EMI.",
  location: "Bangalore, India",
  email: "careeradvisor@megaryse.com",
  hrEmail: "careeradvisor@megaryse.com",
  phone: "+91 87480 34720",
  phoneHref: "tel:+918748034720",
  whatsappNumber: "+91 84318 67374",
  whatsappHref: "https://wa.me/918431867374",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/megaryse_edcntr/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/megaryse-educntr" },
    { name: "WhatsApp", href: "https://wa.me/918431867374" }
  ],
  assets: {
    logo: "/assets/logo.png",
    footerLogo: "/assets/logo.png",
    favicon: "/assets/logo.png",
    hero: "/assets/hero-education.jpg",
    ctaBg: "/assets/cta-journey-bg.jpg",
    team: "/assets/life-team.jpg",
    director: "/assets/director.webp"
  }
};

export function getYearsExperience() {
  const start = new Date("2010-09-04");
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const m = now.getMonth() - start.getMonth();
  const d = now.getDate() - start.getDate();
  if (m < 0 || (m === 0 && d < 0)) years -= 1;
  return Math.max(0, years);
}

export const HOME_STATS = [
  { number: "20+", target: 20, suffix: "+", label: "Universities" },
  { number: "200+", target: 200, suffix: "+", label: "Specializations" },
  { number: "98%", target: 98, suffix: "%", label: "Success Rate" },
  { number: "10K", target: 10, suffix: "K", label: "Active Students" }
];

export const ABOUT_METRICS = [
  { number: "20+", label: "Universities" },
  { number: "200+", label: "Specializations" },
  { number: "98%", label: "Success Rate" },
  { number: "10K", label: "Active Students" }
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: "01",
    tag: "COUNSELING",
    title: "Expert Career Counseling",
    description: "Our experienced counselors provide personalized guidance tailored to your career aspirations and goals.",
    link: "/courses",
    linkText: "Career Counseling Services",
    image: "/assets/counseling.webp",
    alt: "Career counselor guiding a student with university options"
  },
  {
    id: "02",
    tag: "PROGRAMS",
    title: "Wide Range of Programs",
    description: "Choose from hundreds of programs across management, technology, arts, and sciences from top universities.",
    link: "/courses",
    linkText: "Explore Programs",
    image: "/assets/programs.webp",
    alt: "Students exploring diverse academic programs"
  },
  {
    id: "03",
    tag: "ADMISSIONS",
    title: "Seamless Admission Process",
    description: "We handle all the paperwork and documentation, making your admission process smooth and hassle-free.",
    link: "/contact",
    linkText: "Get Started",
    image: "/assets/admission.jpg",
    alt: "Admissions counselor guiding a student through paperwork and enrollment on a laptop"
  }
];

export const TESTIMONIALS = [
  {
    id: "001",
    name: "Nagma",
    role: "Working Professional",
    initials: "NA",
    rating: 5,
    quote: "I honestly thought I needed an MBA if I wanted to grow. In my counselling session, we talked about what I do now, my experience and where I want to go next. That's when I understood which specialisation actually made sense for me.",
    text: "I honestly thought I needed an MBA if I wanted to grow. In my counselling session, we talked about what I do now, my experience and where I want to go next. That's when I understood which specialisation actually made sense for me."
  },
  {
    id: "002",
    name: "Nihala",
    role: "Working Professional",
    initials: "NI",
    rating: 5,
    quote: "After graduation I was really confused. Should I start working or keep studying? Talking to the team helped me see my options clearly, and I feel much more sure about my decision now.",
    text: "After graduation I was really confused. Should I start working or keep studying? Talking to the team helped me see my options clearly, and I feel much more sure about my decision now."
  },
  {
    id: "003",
    name: "Adersh",
    role: "Career Advancer",
    initials: "AD",
    rating: 5,
    quote: "What I liked was that they didn't jump straight to universities and courses. They first wanted to know what I was looking for in my career. That made a difference.",
    text: "What I liked was that they didn't jump straight to universities and courses. They first wanted to know what I was looking for in my career. That made a difference."
  },
  {
    id: "004",
    name: "Vaishnavi",
    role: "Working Professional",
    initials: "VA",
    rating: 5,
    quote: "I'd been planning to study further for ages, but work kept getting in the way and I kept putting it off. My counsellor helped me figure out what I could realistically manage with my schedule, without giving up on my career goals.",
    text: "I'd been planning to study further for ages, but work kept getting in the way and I kept putting it off. My counsellor helped me figure out what I could realistically manage with my schedule, without giving up on my career goals."
  },
  {
    id: "005",
    name: "Karthik",
    role: "Postgraduate Learner",
    initials: "KA",
    rating: 5,
    quote: "There are so many courses and universities online, it gets confusing fast. The team helped me shortlist based on my background and future plans. For once, I knew why I was choosing a programme and wasn't just doing what everyone else was.",
    text: "There are so many courses and universities online, it gets confusing fast. The team helped me shortlist based on my background and future plans. For once, I knew why I was choosing a programme and wasn't just doing what everyone else was."
  },
  {
    id: "006",
    name: "Prapti",
    role: "Working Professional",
    initials: "PR",
    image: "/assets/review-prapti.jpg",
    rating: 5,
    quote: "Neetal from MegaRyse guided me throughout my MBA journey. During the initial counselling session, we discussed my current role, professional experience, and future career aspirations. This helped me identify the right specialisation that aligned with my experience and career goals. Throughout the two-year programme, the MegaRyse team provided continuous guidance, timely information, and support at every stage. Their consistent assistance and the right guidance at the right time helped me successfully complete my MBA with flying colours.",
    text: "Neetal from MegaRyse guided me throughout my MBA journey. During the initial counselling session, we discussed my current role, professional experience, and future career aspirations. This helped me identify the right specialisation that aligned with my experience and career goals. Throughout the two-year programme, the MegaRyse team provided continuous guidance, timely information, and support at every stage. Their consistent assistance and the right guidance at the right time helped me successfully complete my MBA with flying colours."
  }
];

export const ABOUT_STORY = [
  "MegaRyse EduCntr is a next-generation EdTech startup committed to redefining higher education through accredited online degree and certification programs designed for today's fast-evolving career landscape. We understand the needs of modern learners balancing work, personal commitments, and career growth and create learning pathways that are flexible, accessible, and outcome driven.",
  "By partnering with leading universities and institutions, MegaRyse EduCntr delivers high-quality, industry-relevant programs that combine academic excellence with real-world applicability. Our offerings are structured to be affordable without compromising on credibility, ensuring learners gain recognized qualifications that add real value to their professional journey.",
  "From personalized counseling and seamless enrollment to continuous learner support, we guide students at every stage of their educational journey. At MegaRyse EduCntr, our mission is simple: to empower working professionals and aspiring learners with the right education, skills, and confidence to rise higher in their careers."
];

export const DIRECTOR_INFO = {
  eyebrow: "Leadership with purpose",
  title: "Our Director",
  paragraphs: [
    "At the heart of MegaRyse EduCntr is a clear belief: every learner deserves access to credible education, honest guidance, and opportunities that create meaningful career growth.",
    "Our Director leads this vision with empathy, integrity, and a strong commitment to student success. Her learner-first approach shapes everything we do—from building trusted university partnerships to creating flexible learning pathways and ensuring every student receives personal support throughout their journey."
  ],
  quote: "“Education should do more than award a qualification, it should give every learner the confidence and opportunity to rise.”",
  image: "/assets/director.webp"
};

export const MEGARYSE_EDGE = [
  {
    num: "01",
    title: "Built for Real Careers, Not Just Certificates",
    description: "Every program is curated to match current industry expectations, helping you gain skills that translate directly into career growth and better opportunities.",
    image: "/assets/edge-careers.jpg"
  },
  {
    num: "02",
    title: "Designed Around Your Work Life",
    description: "Our flexible learning model fits seamlessly into your schedule, allowing you to study without stepping away from your job or personal commitments.",
    image: "/assets/edge-worklife.jpg"
  },
  {
    num: "03",
    title: "Honest Pricing, Maximum Value",
    description: "No hidden costs, no fine print. We offer affordable programs with complete fee transparency so you can plan your education with confidence.",
    image: "/assets/edge-pricing.jpg"
  },
  {
    num: "04",
    title: "Support That Goes Beyond Admission",
    description: "Our relationship doesn't end at enrollment. From counselling to onboarding and continuous academic coordination, we stay with you at every step.",
    image: "/assets/edge-support.jpg"
  },
  {
    num: "05",
    title: "Guidance Tailored to You",
    description: "We take time to understand your background and ambitions, helping you choose a program that truly aligns with your long-term career goals.",
    image: "/assets/edge-guidance.jpg"
  }
];

export const LIFE_AT_MEGARYSE = [
  { id: 1, src: "/assets/life-01.png", caption: "One team, one mission", orientation: "landscape" },
  { id: 2, src: "/assets/life-05.png", caption: "Mentorship in every conversation", orientation: "landscape" },
  { id: 3, src: "/assets/life-09.png", caption: "Culture of ambition & care", orientation: "landscape" },
  { id: 4, src: "/assets/life-retreat.jpg", caption: "Moments beyond the desk", orientation: "landscape" },
  { id: 5, src: "/assets/life-festive-2.jpg", caption: "Lighting the lamp of knowledge", orientation: "portrait" },
  { id: 6, src: "/assets/life-festive-4.jpg", caption: "Togetherness that powers our purpose", orientation: "portrait" }
];

export const CAREER_BENEFITS = [
  {
    title: "Innovative Work Culture",
    description: "Be part of a team that is transforming education and making a real impact.",
    tag: "01 / CULTURE"
  },
  {
    title: "Career Growth & Learning",
    description: "Upskill, evolve, and grow with every opportunity.",
    tag: "02 / GROWTH"
  },
  {
    title: "Collaborative Environment",
    description: "Work alongside motivated, passionate professionals who support each other.",
    tag: "03 / TEAM"
  }
];

export const CAREER_OPENINGS = [
  {
    title: "Education Counselor",
    description: "Help learners choose the right career paths and programs.",
    department: "Student Services",
    location: "Remote / Hybrid",
    type: "Full-time"
  },
  {
    title: "Digital Marketing Executive",
    description: "Plan and execute impactful digital campaigns.",
    department: "Marketing",
    location: "Bangalore",
    type: "Full-time"
  },
  {
    title: "Business Development Manager",
    description: "Build partnerships and drive business growth.",
    department: "Business Development",
    location: "Mumbai",
    type: "Full-time"
  },
  {
    title: "Student Support Executive",
    description: "Assist students with admissions and ongoing support.",
    department: "Student Services",
    location: "Remote",
    type: "Full-time"
  }
];

export const COURSE_CATEGORIES = [
  { id: "postgraduate", label: "Masters" },
  { id: "undergraduate", label: "Bachelors" },
  { id: "professional", label: "Certification" }
];

export const CATEGORY_MAP = {
  undergraduate: ["Undergraduate Programs"],
  postgraduate: ["Postgraduate Programs"],
  professional: ["Professional & Certificate Courses", "Diploma Programs"]
};

export function toCourseSlug(shortName) {
  return shortName
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const COURSES = [
  {
    id: 1,
    shortName: "B.Com",
    fullName: "Bachelor of Commerce",
    category: "Undergraduate Programs",
    duration: "3 Years",
    mode: "Online",
    description: "The Online Bachelor of Commerce (BCom) is a three-year programme designed to build a strong foundation in commerce, finance, and business management. It combines theoretical concepts with practical insights in accounting, economics, management, and entrepreneurship.",
    specializations: ["Accounting", "Finance", "Banking", "Auditing"],
    careerPaths: ["Chartered Accountant (CA)", "Financial Analyst", "Banker", "Investment Consultant"]
  },
  {
    id: 2,
    shortName: "BBA",
    fullName: "Bachelor of Business Administration",
    category: "Undergraduate Programs",
    duration: "3 Years",
    mode: "Online",
    description: "Focused on building managerial, leadership, and entrepreneurial skills across marketing, finance, human resources, operations, and international business.",
    specializations: ["Marketing", "Finance", "Human Resources", "Operations", "International Business"],
    careerPaths: ["Business Manager", "Marketing Executive", "HR Executive", "Entrepreneur"]
  },
  {
    id: 3,
    shortName: "BCA",
    fullName: "Bachelor of Computer Applications",
    category: "Undergraduate Programs",
    duration: "3 Years",
    mode: "Online",
    description: "Designed for students interested in software development, web development, cybersecurity, cloud computing, and IT management.",
    specializations: ["Software Development", "Web Development", "Cyber Security", "Data Analytics"],
    careerPaths: ["Software Developer", "Web Developer", "System Analyst", "IT Consultant"]
  },
  {
    id: 4,
    shortName: "BA",
    fullName: "Bachelor of Arts",
    category: "Undergraduate Programs",
    duration: "3 Years",
    mode: "Online",
    description: "Offers a wide range of humanities and social science disciplines to build critical thinking, communication, and research foundations.",
    specializations: ["Economics", "Psychology", "Political Science", "English Literature"],
    careerPaths: ["Civil Services", "Content Writer", "Teacher", "Social Worker"]
  },
  {
    id: 5,
    shortName: "MBA",
    fullName: "Master of Business Administration",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "A two-year online postgraduate programme designed for working professionals and aspiring managers seeking to enhance their strategic, managerial, and leadership capabilities.",
    specializations: [
      "Business Management",
      "Finance",
      "Marketing",
      "Operations & Data Sciences",
      "Human Resource Management",
      "IT Management",
      "Business Analytics"
    ],
    careerPaths: ["Business Consultant", "Marketing Manager", "Finance Manager", "Operations Head"]
  },
  {
    id: 6,
    shortName: "MCA",
    fullName: "Master of Computer Applications",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Advanced postgraduate program focused on software engineering, cloud computing, AI & ML, cybersecurity, and computer science.",
    specializations: ["Software Engineering", "Cloud Computing", "AI & ML", "Cyber Security"],
    careerPaths: ["Senior Software Developer", "System Architect", "Data Engineer", "IT Manager"]
  },
  {
    id: 14,
    shortName: "MBA WX",
    fullName: "MBA for Working Professionals",
    category: "Postgraduate Programs",
    duration: "24 Months",
    mode: "Online",
    description: "A 24-month postgraduate programme at Dr. D. Y. Patil Vidyapeeth, Pune designed for professionals with 3+ years of experience, offered in collaboration with IFC France and Media School International with dual international certification.",
    specializations: ["Marketing", "HR", "FinTech", "AI & Machine Learning", "Business Analytics", "Digital Marketing", "Supply Chain Management"],
    careerPaths: ["Senior Manager", "Business Unit Lead", "Strategy Consultant", "Operations Director"]
  },
  {
    id: 21,
    shortName: "MSC_DS",
    fullName: "M.Sc Data Science",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year Online Master of Science in Data Science designed to equip professionals with in-demand data analytics, statistical modeling, and machine learning skills.",
    specializations: ["Data Analytics", "Machine Learning", "Big Data Analytics", "Statistical Analysis"],
    careerPaths: ["Data Scientist", "ML Engineer", "Analytics Lead", "Business Intelligence Architect"]
  },
  {
    id: 22,
    shortName: "MCOM",
    fullName: "Master of Commerce",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year Online Master of Commerce programme designed for graduates seeking advanced knowledge in commerce, finance, accounting, international business, and analytics.",
    specializations: ["Financial Management", "FinTech", "International Business", "Analytics"],
    careerPaths: ["Corporate Finance Manager", "Senior Accountant", "Investment Analyst", "Banking Specialist"]
  },
  {
    id: 23,
    shortName: "MSC_MATHS",
    fullName: "M.Sc Mathematics",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year Online Master of Science in Mathematics at Manipal University Jaipur designed to develop advanced knowledge in pure and applied mathematics across four semesters.",
    specializations: ["Data Science", "Computational Science", "Econometrics"],
    careerPaths: ["Quantitative Analyst", "Data Scientist", "Researcher", "Academician"]
  },
  {
    id: 24,
    shortName: "MA_ECONOMICS",
    fullName: "Master of Arts in Economics",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year online Master of Arts in Economics blending advanced economic theory with practical real-world applications in Applied and Financial Economics.",
    specializations: ["Applied Economics", "Financial Economics"],
    careerPaths: ["Economist", "Policy Analyst", "Financial Researcher", "Economic Consultant"]
  },
  {
    id: 25,
    shortName: "MAJMC",
    fullName: "MA Journalism & Mass Communication",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year postgraduate program providing a future-ready blend of journalism, digital media, public relations (PR), and corporate communication.",
    specializations: ["Journalism", "Digital Media", "Public Relations", "Corporate Communication"],
    careerPaths: ["Journalist", "PR Manager", "Digital Media Strategist", "Content Director"]
  },
  {
    id: 26,
    shortName: "MA_ENGLISH",
    fullName: "Master of Arts in English",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year Online MA in English offered by Sikkim Manipal University covering drama, poetry, fiction, critical theory, and research methodology.",
    specializations: ["American Literature", "Indian Literature", "Post-Colonial Literature", "World Literature"],
    careerPaths: ["Editor", "Educator", "Content Strategist", "Literary Researcher"]
  },
  {
    id: 27,
    shortName: "MA_POLITICAL_SCIENCE",
    fullName: "Master of Arts in Political Science",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year Online MA in Political Science at SMU providing a comprehensive understanding of political theory, governance, international relations, and public policy.",
    specializations: ["Indian Politics", "Western Political Thought", "International Relations", "Public Policy"],
    careerPaths: ["Policy Researcher", "Civil Services Aspirant", "Political Analyst", "Public Affairs Specialist"]
  },
  {
    id: 28,
    shortName: "MA_SOCIOLOGY",
    fullName: "Master of Arts in Sociology",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Two-year postgraduate programme at SMU exploring sociological theories, Indian society, culture, globalization, development, and social movements.",
    specializations: ["Sociological Theories", "Indian Society", "Globalization", "Social Movements"],
    careerPaths: ["Social Researcher", "NGO Program Lead", "Policy Consultant", "Academician"]
  },
  {
    id: 29,
    shortName: "MA",
    fullName: "Master of Arts",
    category: "Postgraduate Programs",
    duration: "2 Years",
    mode: "Online",
    description: "Postgraduate academic degree programme offering specialised understanding in journalism & mass communication and public policy & governance.",
    specializations: ["Journalism & Mass Communication", "Public Policy & Governance"],
    careerPaths: ["Media Strategist", "Policy Analyst", "Communications Lead"]
  },
  {
    id: 30,
    shortName: "PM · IITD",
    school: "IIT Delhi",
    fullName: "Project Management (PM)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹1,05,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IITD PM Brochure",
    description: "Executive certification programme from IIT Delhi equipping professionals with structured project planning, risk control, agile execution, and delivery leadership skills.",
    specializations: ["Project Planning", "Risk & Quality Control", "Agile Delivery", "Resource Scheduling"],
    careerPaths: ["Project Manager", "Program Lead", "PMO Specialist", "Delivery Manager"]
  },
  {
    id: 31,
    shortName: "TAILP · IITD",
    school: "IIT Delhi",
    fullName: "Technology and AI Leadership Programme (TAILP)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹1,74,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IITD TAILP Brochure",
    description: "IIT Delhi executive leadership track built for technology leaders driving AI transformation, enterprise architecture decisions, and cross-functional digital strategy.",
    specializations: ["AI Strategy", "Technology Leadership", "Digital Transformation", "Enterprise Systems"],
    careerPaths: ["CTO / VP Engineering", "AI Program Director", "Digital Transformation Lead", "Tech Strategist"]
  },
  {
    id: 32,
    shortName: "AGAI · IITD",
    school: "IIT Delhi",
    fullName: "Applied Generative AI (AGAI)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹1,45,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IITD AGAI Brochure",
    description: "Hands-on IIT Delhi certification covering large language models, prompt engineering, RAG workflows, and applied Generative AI deployment for enterprise use cases.",
    specializations: ["Generative AI", "LLMs & Prompt Engineering", "RAG Architectures", "Applied AI Systems"],
    careerPaths: ["Generative AI Engineer", "AI Product Manager", "ML Solutions Architect", "Automation Lead"]
  },
  {
    id: 33,
    shortName: "AIDS · IITD",
    school: "IIT Delhi",
    fullName: "Artificial Intelligence & Data Science (AIDS)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹1,60,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IITD AIDS Brochure",
    description: "Comprehensive IIT Delhi executive programme spanning statistical data science, supervised & deep learning models, predictive analytics, and production AI pipelines.",
    specializations: ["Machine Learning", "Deep Learning", "Data Science", "Predictive Analytics"],
    careerPaths: ["Data Scientist", "AI Engineer", "Analytics Manager", "MLOps Specialist"]
  },
  {
    id: 34,
    shortName: "HCMA · IIMK",
    school: "IIM Kozhikode",
    fullName: "Healthcare Management and AI Applications (HCMA)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹2,25,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IIMK HCMA Brochure",
    description: "Specialized IIM Kozhikode executive programme bridging modern hospital & healthcare management with AI diagnostics, clinical analytics, and health-tech innovation.",
    specializations: ["Healthcare Operations", "AI in Healthcare", "Clinical Analytics", "HealthTech Strategy"],
    careerPaths: ["Healthcare Operations Director", "HealthTech Product Lead", "Hospital Strategist", "Clinical Analytics Head"]
  },
  {
    id: 35,
    shortName: "SMP · IIMK",
    school: "IIM Kozhikode",
    fullName: "Senior Management Programme (SMP)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹6,23,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IIMK SMP Brochure",
    description: "Flagship IIM Kozhikode leadership programme tailored for senior executives transitioning into CXO roles across corporate strategy, finance, governance, and global growth.",
    specializations: ["Corporate Strategy", "Financial Leadership", "Executive Decision-Making", "Global Markets"],
    careerPaths: ["CXO / Business Head", "Senior Vice President", "General Manager", "Managing Director"]
  },
  {
    id: 36,
    shortName: "ASMP · IIMK",
    school: "IIM Kozhikode",
    fullName: "Advanced Senior Management Programme (ASMP)",
    category: "Professional & Certificate Courses",
    duration: "2x / year",
    mode: "Executive Certificate",
    programFee: "₹3,04,000 + GST",
    frequency: "2x / year",
    brochureLabel: "IIMK ASMP Brochure",
    description: "Advanced IIM Kozhikode executive programme strengthening board-level leadership, strategic scaling, organizational agility, and enterprise value creation.",
    specializations: ["Boardroom Strategy", "Enterprise Scaling", "Leadership & Governance", "Business Innovation"],
    careerPaths: ["Executive Director", "VP Strategy", "Business Unit Head", "Enterprise Leader"]
  },
  {
    id: 19,
    shortName: "DIPLOMA",
    fullName: "Online Diploma Programmes",
    category: "Diploma Programs",
    duration: "1 Year",
    mode: "Online",
    description: "NMIMS CDOE one-year online diploma programmes designed for working professionals seeking specialised, industry-ready skills in Finance, Marketing, Business, Operations, or HR Management.",
    specializations: [
      "Diploma in Finance Management",
      "Diploma in Marketing Management",
      "Diploma in Business Management",
      "Diploma in Operations Management",
      "Diploma in Human Resource Management"
    ],
    careerPaths: [
      "Financial Auditor",
      "Financial Planning Analyst",
      "Product Manager",
      "Brand Manager",
      "Business Strategy Manager",
      "Operations Manager",
      "Talent Acquisition Manager"
    ]
  },
  {
    id: 20,
    shortName: "CERTIFICATION",
    fullName: "Certificate in Business Management",
    category: "Professional & Certificate Courses",
    duration: "6 Months",
    mode: "Online",
    description: "NMIMS CDOE six-month Certificate in Business Management covering Business Communication, Financial Accounting, HRM, Micro & Macro Economics, and Marketing Management.",
    specializations: ["Business Management"],
    careerPaths: ["Business Development Manager", "Business Strategy Manager"]
  },
  {
    id: 15,
    shortName: "CPDM",
    fullName: "Certificate Programme in Digital Marketing",
    category: "Professional & Certificate Courses",
    duration: "6 Months",
    mode: "Online",
    description: "A 6-month online certification programme at Dr. D. Y. Patil Vidyapeeth, Pune covering SEO, social media marketing, integrated marketing communication, and digital strategies.",
    specializations: ["SEO", "Social Media Marketing", "Digital Strategies"],
    careerPaths: ["Digital Marketing Executive", "SEO Specialist", "Social Media Manager", "Performance Marketer"]
  },
  {
    id: 16,
    shortName: "CPHAHM",
    fullName: "Certificate Programme in Hospital & Healthcare Management",
    category: "Professional & Certificate Courses",
    duration: "6 Months",
    mode: "Online",
    description: "A 6-month online certification programme at Dr. D. Y. Patil Vidyapeeth, Pune focused on hospital operations, healthcare services marketing, quality management, and legal aspects.",
    specializations: ["Hospital Administration", "Healthcare Operations", "Healthcare Management"],
    careerPaths: ["Hospital Administrator", "Healthcare Operations Executive", "Clinic Manager"]
  }
];

export const UNIVERSITIES = [
  {
    id: 1,
    name: "Vellore Institute of Technology (VIT)",
    fullName: "Vellore Institute of Technology (VIT)",
    slug: "vit-online",
    location: "India",
    courseIds: [5, 6, 21],
    logo: "/assets/uni-vit.webp",
    summary: "Prestigious AICTE-approved & UGC-entitled online postgraduate degrees in MBA, MCA, and M.Sc Data Science with VIT alumni recognition."
  },
  {
    id: 5,
    name: "Amity University",
    fullName: "Amity University Online",
    slug: "amity-university",
    location: "India",
    courseIds: [1, 2, 3, 4, 5, 6, 21, 22, 29],
    logo: "/assets/uni-amity.webp",
    admissionStatus: "Open",
    benefits: {
      emi: "No-cost EMI available",
      scholarships: [
        "Defence personnel",
        "Government employees",
        "Differently-abled individuals",
        "Academically outstanding students"
      ]
    },
    summary: "Global accreditations (WASC, QAA, WES) across nine UG & PG online degrees with HCLTech, KPMG, and TCS iON industry partnerships."
  },
  {
    id: 3,
    name: "Manipal University Jaipur (MUJ)",
    fullName: "Manipal University Jaipur (MUJ)",
    slug: "manipal-university-jaipur",
    location: "India",
    courseIds: [1, 2, 3, 22, 5, 6, 23, 24, 25],
    logo: "/assets/uni-manipal.webp",
    summary: "Nine accredited online UG & PG pathways across commerce, management, IT, mathematics, economics, and journalism with Coursera access."
  },
  {
    id: 2,
    name: "NMIMS",
    fullName: "Narsee Monjee Institute of Management Studies (NMIMS)",
    slug: "nmims-university",
    location: "India",
    courseIds: [1, 2, 5, 19, 20],
    logo: "/assets/uni-nmims.webp",
    summary: "NMIMS Centre for Distance and Online Education (CDOE) offering B.Com, BBA, MBA, 1-year Diplomas, and 6-month Business Management certificates."
  },
  {
    id: 4,
    name: "Sikkim Manipal University (SMU)",
    fullName: "Sikkim Manipal University (SMU)",
    slug: "sikkim-manipal-university",
    location: "India",
    courseIds: [4, 1, 22, 5, 6, 26, 27, 28],
    logo: "/assets/uni-smu.webp",
    summary: "Flexible UGC-entitled UG & PG online programs spanning BA, B.Com, M.Com, MBA, MCA, MA English, Political Science, and Sociology."
  },
  {
    id: 7,
    name: "Bennett University",
    fullName: "Bennett University",
    slug: "bennet-university",
    location: "India",
    courseIds: [2, 5],
    logo: "/assets/uni-bennet.webp",
    summary: "Powered by the Times Group legacy, offering NAAC A+ accredited 100% online BBA and MBA programmes with live interactive sessions."
  },
  {
    id: 6,
    name: "Dr. D. Y. Patil Vidyapeeth, Pune",
    fullName: "Dr. D. Y. Patil Vidyapeeth, Pune",
    slug: "dy-patil-pune",
    location: "India",
    courseIds: [2, 5, 14, 6, 15, 16],
    logo: "/assets/uni-dypatil.webp",
    summary: "UGC-approved & NAAC A++ accredited online BBA, MBA, MBA WX (dual international certification), MCA, and 6-month certificate courses."
  }
];

const NO_COST_EMI = "No-cost EMI available";
const STANDARD_SCHOLARSHIPS = [
  "Defence personnel",
  "Government employees",
  "Differently-abled individuals",
  "Academically outstanding students"
];

export const UNIVERSITY_COURSE_DETAILS = {
  "vit-online": {
    mba: {
      heroTitle: "Master of Business Administration",
      duration: "2 Years",
      mode: "Online",
      overview: "The Vellore Institute of Technology (VIT) presents a two-year Online Master of Business Administration (MBA) programme crafted to provide a dynamic and career-enhancing learning experience. This programme is designed to deepen your understanding of business practices, sharpen your leadership capabilities, encourage innovative thinking, enable strategic decision-making, and equip you to capitalize on emerging growth opportunities.",
      highlights: [
        "Access to exclusive VIT alumni gatherings and valuable networking platforms",
        "Dedicated recorded modules focused on interview readiness and career preparation",
        "Interactive live online classes delivered by VIT’s distinguished management faculty, with the flexibility of recorded session access",
        "Receive an MBA qualification equivalent to a postgraduate degree earned through conventional classroom learning",
        "A competitively priced and highly regarded MBA that enhances career prospects",
        "Specializations in HR, Finance, Marketing, General Management, Operations and Supply Chain enhance career opportunities",
        "Official VIT alumni recognition upon successful completion of the programme"
      ],
      specializations: ["HR", "Finance", "Marketing", "General Management", "Operations & Supply Chain"],
      eligibility: ["Qualification: Bachelor’s degree (minimum 3 years)", "Minimum Marks: 50% (45% reserved)"],
      fees: { applicationFee: "₹1,200", totalFee: "₹1,80,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mca: {
      heroTitle: "Master of Computer Applications",
      duration: "2 Years",
      mode: "Online",
      overview: "The Vellore Institute of Technology (VIT) presents a two-year Online Master of Computer Applications (MCA) programme designed to deliver a flexible, industry-focused, and career-advancing learning experience. The programme strengthens core computer science fundamentals, enhances expertise in software development and IT, fosters innovation, and prepares learners to excel in today’s rapidly evolving digital economy.",
      highlights: [
        "UGC-entitled and AICTE-approved postgraduate degree",
        "Flexible online format suited for working professionals",
        "Comprehensive curriculum covering computer science fundamentals, advanced IT, and software engineering",
        "Exposure to cutting-edge tools and technologies including Python, Java, AI, Machine Learning, Cyber Security, Big Data Analytics, Blockchain, Computer Networks, VR/AR, and Mobile App Development",
        "Dual specialization option in AI & Machine Learning, along with Cyber Security available as a separate single specialization",
        "Prestigious and cost-effective qualification equivalent to an on-campus MCA degree",
        "Designed to prepare graduates for high-growth roles in IT, multinational corporations, and start-ups"
      ],
      specializations: ["AI & Machine Learning", "Cyber Security"],
      eligibility: [
        "Applicants must have completed a BCA, B.Sc. (Computer Science/IT), or a Bachelor’s degree in Computer Science/Engineering/IT (or equivalent) with at least 50% marks (45% for reserved categories). Alternatively, applicants with any 3-year bachelor’s degree are eligible provided they secured at least 50% marks (45% reserved) and studied Mathematics at the 10+2 or graduation level."
      ],
      fees: { applicationFee: "₹1,200", totalFee: "₹1,60,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "msc-ds": {
      heroTitle: "M.Sc Data Science",
      duration: "2 Years",
      mode: "Online",
      overview: "The Vellore Institute of Technology (VIT) presents a two-year Online Master of Science in Data Science (M.Sc. Data Science) programme designed to equip professionals with in-demand data analytics and machine learning skills. The programme builds a strong foundation in data science concepts, enhances expertise through specialised electives such as marketing analytics, financial data analytics, and big data analytics, and develops the ability to analyse complex datasets for strategic decision-making.",
      highlights: [
        "An online M.Sc. Data Science programme that is easily accessible",
        "A degree comparable to a postgraduate programme earned through traditional classroom learning",
        "A comprehensive curriculum with a choice of electives to integrate knowledge from multiple domains",
        "Live online learning from VIT’s distinguished faculty, with access to recorded sessions",
        "Data Science is available as a specialisation option",
        "Official alumni status from Vellore Institute of Technology",
        "A well-priced, esteemed programme that unlocks diverse career opportunities"
      ],
      specializations: ["Data Science", "Marketing Analytics", "Financial Data Analytics", "Big Data Analytics"],
      eligibility: [
        "Applicants must hold a bachelor’s degree of at least three years’ duration in statistics, mathematics, computer science, engineering, technology, or a related discipline from a recognized university or institution, with a minimum of two years of coursework in mathematics or statistics, and an aggregate grade of at least 50% (45% for reserved categories)."
      ],
      fees: { applicationFee: "₹1,200", totalFee: "₹1,70,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "nmims-university": {
    "b-com": {
      heroTitle: "Bachelor of Commerce (BCOM)",
      duration: "3 Years",
      mode: "Online",
      overview: "Narsee Monjee Institute of Management Studies (NMIMS) Centre for Distance and Online Education (CDOE) offers a three-year Online Bachelor of Commerce (BCom) programme designed to build a strong foundation in commerce, finance, and business management. The programme combines theoretical knowledge with practical insights across accounting, economics, management, and entrepreneurship.",
      highlights: [
        "Flexible online learning with 24/7 access to live and recorded lectures across multiple devices and platforms",
        "Curriculum designed by experienced academicians and industry experts to ensure academic excellence and industry relevance",
        "Comprehensive three-year programme structured across six semesters with foundational and advanced commerce subjects",
        "Advanced topics such as Corporate Finance, Strategic Management, Financial Modelling, Investment Analysis, and Entrepreneurship Management",
        "Technology-enabled learning through a mobile-app-based learning management system",
        "Opportunity to develop employability skills and practical financial knowledge",
        "Official NMIMS CDOE alumni status and access to the global NMIMS alumni network upon completion"
      ],
      eligibility: ["HSC (10+2) in any discipline from a recognized Board with minimum 50% (45% for SC/ST/OBC/PwD)."],
      fees: { applicationFee: "₹11,200", totalFee: "₹1,08,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    bba: {
      heroTitle: "Bachelor of Business Administration (BBA)",
      duration: "3 Years",
      mode: "Online",
      overview: "The Bachelor of Business Administration (BBA) at NMIMS CDOE is a three-year undergraduate programme spread across six semesters designed to build a strong foundation in business management and its core functional areas—integrating management, finance, marketing, economics, and contemporary topics like Digital Marketing and Business Analytics.",
      highlights: [
        "3-year undergraduate programme structured across 6 semesters (144 credits)",
        "Core areas: Management, Finance, Marketing, Economics, and Business Analytics",
        "Strong foundation through Principles of Management, Financial Accounting, and Business Communication",
        "Elective tracks available in Marketing & Finance and Business Analytics",
        "Industry-relevant curriculum including Digital Marketing, Time Series Forecasting, and Financial Analysis",
        "Modern IT-enabled learning environment and NMIMS CDOE alumni network access"
      ],
      specializations: ["Marketing & Finance", "Business Analytics"],
      subTracks: [
        { slug: "bba-mf", label: "BBA (Marketing & Finance)" },
        { slug: "bba-ba", label: "BBA (Business Analytics Elective)" }
      ],
      eligibility: ["10+2 (or equivalent) or 3-year Diploma after 10th with minimum 50% (General) / 45% (SC/ST/OBC/PwD)."],
      fees: {
        applicationFee: "₹11,200",
        totalFee: "BBA (Marketing & Finance): ₹1,50,000 | BBA (Business Analytics): ₹1,80,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "bba-mf": {
      heroTitle: "BBA (Marketing & Finance)",
      duration: "3 Years",
      mode: "Online",
      overview: "Narsee Monjee Institute of Management Studies (NMIMS) Centre for Distance and Online Education (CDOE) presents the Bachelor of Business Administration (Marketing & Finance), a three-year undergraduate programme spread across six semesters, designed to build a strong foundation in business management, marketing, and financial management.",
      highlights: [
        "Flexible three-year programme structured across six semesters (144 programme credits, six subjects per semester)",
        "Specialised learning in Marketing and Finance for strategy, financial management, and business decision-making",
        "Strong foundation in Principles of Management, Business Communication, Financial Accounting, and Microeconomics",
        "Advanced subjects including Strategic Management, Project Management, Operations & Supply Chain Management, and Retail Management",
        "Industry-relevant topics including Digital Marketing, Integrated Marketing Communication, Time Series Forecasting, and Financial Analysis"
      ],
      specializations: ["Marketing", "Finance"],
      eligibility: ["Qualification: 10+2 with minimum 50% marks (45% reserved categories)."],
      fees: { applicationFee: "₹11,200", totalFee: "₹1,50,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "bba-ba": {
      heroTitle: "BBA (Business Analytics Elective)",
      duration: "3 Years",
      mode: "Online",
      overview: "Narsee Monjee Institute of Management Studies (NMIMS) Centre for Distance and Online Education (CDOE) presents the Bachelor of Business Administration (Marketing, Finance & Business Analytics), a three-year undergraduate programme spread across six semesters integrating core management with data-driven analytics.",
      highlights: [
        "Flexible three-year programme structured across six semesters (144 programme credits)",
        "Business Analytics electives offered in the 2nd and 3rd year covering data analysis, forecasting, and analytics applications",
        "Core foundation in Principles of Management, Financial Accounting, Microeconomics, and Business Communication",
        "Industry-relevant topics including Digital Marketing, Integrated Marketing Communication, Time Series Forecasting, and Analytics Tools"
      ],
      specializations: ["Marketing", "Finance", "Business Analytics"],
      eligibility: ["Qualification: 10+2 with minimum 50% marks (45% reserved categories)."],
      fees: { applicationFee: "₹11,200", totalFee: "₹1,80,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration (MBA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Narsee Monjee Institute of Management Studies (NMIMS) CDOE offers a two-year Online Master of Business Administration (MBA) programme designed for working professionals and aspiring managers seeking to accelerate their career growth without interrupting their work commitments.",
      highlights: [
        "Flexible Online Learning: Study anytime, anywhere with 24/7 access to live and recorded lectures",
        "2-Year Programme Structure: Structured across four semesters with programme validity of up to four years",
        "Expert Faculty & Academic Excellence: Learn from 140+ renowned faculty, including 90+ PhD holders",
        "Case-Based and Application-Oriented Learning: Assessment focused on real-world business problems",
        "Comprehensive Digital Learning Ecosystem: Recorded videos, session podcasts, masterclasses, and digital library",
        "Career Support Services & NMIMS CDOE Global Alumni Network",
        "Specialisations in Business Management, Finance, Marketing, Operations & Data Sciences, and Human Resource Management",
        "Dedicated Student Support via call, ticket, chat, and faculty discussion forums"
      ],
      specializations: [
        "Business Management",
        "Finance",
        "Marketing",
        "Operations & Data Sciences",
        "Human Resource Management"
      ],
      eligibility: ["10+2+3 bachelor's degree from a recognised university with minimum 50% aggregate marks (45% for SC/ST/OBC/PwD)."],
      fees: { applicationFee: "₹11,200", totalFee: "₹2,20,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    diploma: {
      heroTitle: "Online Diploma Programmes",
      duration: "1 Year",
      mode: "Online",
      overview: "NMIMS CDOE one-year online diploma programmes are designed for working professionals seeking to gain specialised, industry-ready skills within a short, focused timeframe through self-paced learning.",
      highlights: [
        "Diploma in Finance Management: Corporate Finance, Cost & Management Accounting, Capital Market & Portfolio Management",
        "Diploma in Marketing Management: Sales Management, Brand Management, and Consumer Behaviour",
        "Diploma in Business Management: Strategic thinking, business frameworks, and managerial decision-making",
        "Diploma in Operations Management: Supply Chain Management, Project Management, and Operations Management",
        "Diploma in Human Resource Management: Compensation, organisational behaviour, manpower planning, and performance management"
      ],
      specializations: [
        "Diploma in Finance Management",
        "Diploma in Marketing Management",
        "Diploma in Business Management",
        "Diploma in Operations Management",
        "Diploma in Human Resource Management"
      ],
      eligibility: ["Applicants must have completed 10+2 from a recognised board with 50% aggregate marks (45% for SC/ST/OBC/PwD)."],
      fees: { applicationFee: "₹11,200", totalFee: "₹1,10,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    certification: {
      heroTitle: "Certificate in Business Management",
      duration: "6 Months",
      mode: "Online",
      overview: "NMIMS CDOE offers a six-month Certificate in Business Management designed for working professionals seeking a strong foundation in management principles and practices in a self-paced online format.",
      highlights: [
        "Duration: Six months, designed for working professionals seeking a short-term, skill-oriented programme",
        "Core Curriculum: Business Communication, Financial Accounting, HRM, Micro & Macro Economics, and Marketing Management",
        "Practical Application: Analyse business challenges and implement strategies to enhance organisational performance",
        "Career Opportunities: Prepares students for Business Development Manager and Business Strategy Manager roles",
        "Flexible Learning: Self-paced online learning allowing participants to study anytime, anywhere"
      ],
      specializations: ["Business Management"],
      eligibility: ["Candidates must have completed Higher Secondary Certificate (HSC) or 10+2 in any discipline from a recognised board."],
      fees: { applicationFee: "₹11,200", totalFee: "₹55,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "manipal-university-jaipur": {
    "b-com": {
      heroTitle: "Bachelor of Commerce",
      duration: "3 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a three-year Online Bachelor of Commerce (B.Com) programme integrating theoretical knowledge with practical skills across accounting, economics, marketing, taxation, and entrepreneurship.",
      highlights: [
        "Flexible online learning with 24/7 access to live and recorded lectures across six semesters",
        "Electives in Banking & FinTech, Business Accounting & Taxation, Accounting with AI, Economics, Business Analytics, Financial Analytics, E-Commerce, and Digital Marketing with AI",
        "Placement assistance including resume building, mock interviews, skill assessments, and AI-powered placement portal",
        "Access to digital learning resources including e-books, journals, and Coursera courses",
        "Alumni status from Manipal University Jaipur upon successful completion"
      ],
      specializations: [
        "Banking & FinTech",
        "Business Accounting & Taxation",
        "Accounting with AI",
        "Economics",
        "Business Analytics",
        "Financial Analytics",
        "E-Commerce",
        "Digital Marketing with AI"
      ],
      eligibility: ["10+2 or diploma with minimum 40% marks (35% reserved categories)."],
      fees: {
        applicationFee: "₹500 (India/Nepal), Free for others",
        totalFee: "Indian: ₹99,000 | Africa: $1,278 | NRI: $1,458 | Others: $1,698",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    bba: {
      heroTitle: "Bachelor of Business Administration",
      duration: "3 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a three-year Online BBA programme combining theoretical knowledge with practical, industry-relevant skills across marketing, finance, HRM, business analytics, and operations management.",
      highlights: [
        "24/7 access to live and recorded lectures across six semesters",
        "Specializations in HRM, Marketing, Finance & Accounting, Entrepreneurship, Data Analytics, Retail & E-Commerce, and Digital Marketing",
        "Additional electives in Cloud Computing, Data Science & Analytics, and Cyber Security",
        "Access to Coursera courses, webinars, projects, and AI-powered placement portal",
        "Alumni status from Manipal University Jaipur upon completion"
      ],
      specializations: [
        "Human Resource Management",
        "Marketing",
        "Finance & Accounting",
        "Entrepreneurship Management & Family Business",
        "Data Analytics",
        "Retail & E-Commerce",
        "Digital Marketing",
        "Cloud Computing",
        "Data Science & Analytics",
        "Cyber Security"
      ],
      eligibility: ["Candidates must have completed 10+2 or 10th + 3-year diploma to apply for MUJ."],
      fees: { applicationFee: "₹500", totalFee: "₹1,35,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    bca: {
      heroTitle: "Bachelor of Computer Applications",
      duration: "3 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a three-year Online BCA programme designed to build strong foundations in computer science and modern technologies like Data Analytics, Cloud Computing, Cybersecurity, and Full Stack Development.",
      highlights: [
        "3-Year Programme Structure across six semesters (flexible completion up to six years)",
        "Hands-On Learning with practical labs, programming exercises, and project-based learning",
        "Electives in Cloud Computing, Data Science & Analytics, and Cyber Security",
        "Career Support including placement assistance, resume building, and mock interviews"
      ],
      specializations: ["Cloud Computing", "Data Science & Analytics", "Cyber Security"],
      eligibility: [
        "10+2 from a recognized board or 10+3 diploma with minimum 40% aggregate marks (35% for reserved categories). Foreign applicants require AIU equivalence certificate."
      ],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian: ₹45,000 | Africa: $640 | NRI: $732 | Others: $852",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mcom: {
      heroTitle: "Master of Commerce",
      duration: "2 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a two-year Online M.Com programme focusing on Finance, Accounting, International Business, and Analytics through live classes, recorded lectures, and digital study resources.",
      highlights: [
        "2-Year Programme Structure across four semesters (flexible completion up to four years)",
        "Focus on finance, accounting, international business, and analytics",
        "Access to digital libraries, journals, Coursera content, and Manipal alumni network"
      ],
      eligibility: ["10+2 and graduation from a recognized university (AIU equivalence for foreign applicants)."],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian: ₹80,000 | Africa: $1,020 | NRI: $1,160 | Others: $1,340",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration",
      duration: "2 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a two-year Online MBA programme designed to develop managerial, analytical, and leadership skills across 13 career-focused specialisations.",
      highlights: [
        "4 semesters (flexible completion up to 4 years) with live classes and recorded lectures",
        "13 Specialisations including Finance, Marketing, HRM, Analytics & Data Science, IT & FinTech, Operations, International Business, BFSI, Digital Marketing, and Retail",
        "Access to digital libraries, journals, Coursera content, and placement assistance",
        "Access to the Manipal alumni network upon completion"
      ],
      specializations: [
        "Finance",
        "Marketing",
        "Human Resource Management",
        "Analytics & Data Science",
        "IT & FinTech",
        "Operations Management",
        "International Business",
        "Information System Management",
        "Project Management",
        "Supply Chain Management",
        "Banking Financial Services & Insurance (BFSI)",
        "Digital Marketing",
        "Retail Management"
      ],
      eligibility: ["Bachelor’s degree with minimum 50% marks (45% reserved)."],
      fees: { applicationFee: "₹500", totalFee: "₹1,80,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS,
      certificates: [
        {
          id: "manipal-mba-sample",
          title: "Master of Business Administration — Sample Degree",
          image: "/assets/cert-manipal-mba.jpeg",
          caption: "Sample certificate awarded on successful completion of the online MBA programme at Manipal University Jaipur."
        }
      ]
    },
    mca: {
      heroTitle: "Master of Computer Applications",
      duration: "2 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a two-year Online MCA programme covering programming, data management, cloud computing, cybersecurity, and AI/ML with virtual labs and hands-on projects.",
      highlights: [
        "Four semesters with flexible completion up to four years",
        "Specialisations in AI & Data Science, Cloud Computing, Cybersecurity, Comprehensive Emerging Technologies, and AI & Machine Learning",
        "Bridge courses available for non-IT graduates during Semester 1",
        "Virtual labs, projects, and placement assistance for IT and technology roles"
      ],
      specializations: [
        "AI & Data Science",
        "Cloud Computing",
        "Cybersecurity",
        "Comprehensive Emerging Technologies",
        "AI & Machine Learning (AI & ML)"
      ],
      eligibility: [
        "10+2+3-year bachelor's degree in CA/CS/IT or other streams (with Semester 1 bridge courses in Computer Fundamentals/IT and Mathematics as applicable) with at least 50% aggregate marks (45% reserved)."
      ],
      fees: { applicationFee: "₹500", totalFee: "₹1,58,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "msc-maths": {
      heroTitle: "M.Sc Mathematics",
      duration: "2 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a two-year Online M.Sc in Mathematics strengthening analytical, problem-solving, and research skills across linear algebra, differential equations, topology, and optimization.",
      highlights: [
        "Four semesters with flexible completion up to four years",
        "Electives in Data Science, Computational Science, and Econometrics",
        "Includes seminars, electives, final project, and Coursera content access"
      ],
      specializations: ["Data Science", "Computational Science", "Econometrics"],
      eligibility: ["B.Sc degree or 10+2+3/4 equivalent bachelor's degree with Mathematics as a compulsory subject."],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian: ₹80,000 | Africa: $510 | NRI: $580 | Others: $670",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "ma-economics": {
      heroTitle: "Master of Arts in Economics",
      duration: "2 Years",
      mode: "Online",
      overview: "Manipal University Jaipur offers a two-year online Master of Arts in Economics blending advanced economic theory with practical real-world applications in Applied and Financial Economics.",
      highlights: [
        "Four semesters with core subjects in Microeconomics, Macroeconomics, Econometrics, and final dissertation",
        "Electives in Health Economics, Behavioral Economics, Labor Economics, and Agriculture Economics",
        "Access to 1,80,000+ e-books, journals, Coursera content, and AI-powered placement support"
      ],
      specializations: ["Applied Economics", "Financial Economics"],
      eligibility: ["Three-year bachelor's degree (10+2+3) from a recognized university or AIU-recognized equivalent."],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian: ₹80,000 | Africa: $1,020 | NRI: $1,160 | Others: $1,340",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    majmc: {
      heroTitle: "MA Journalism & Mass Communication",
      duration: "2 Years",
      mode: "Online",
      overview: "The MUJ Online MA JMC is a two-year postgraduate program providing a future-ready blend of journalism, digital media, public relations (PR), and corporate communication.",
      highlights: [
        "Covers media theories, digital publishing, broadcast journalism, and scriptwriting",
        "Includes internship evaluations, final project, and dissertation",
        "Access to 1,80,000+ e-books, journals, Coursera courses, and AI placement portal"
      ],
      eligibility: ["Three-year bachelor's degree (10+2+3) from a recognized university."],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian: ₹80,000 | Africa: $1,060 | NRI: $1,200 | Others: $1,400",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "sikkim-manipal-university": {
    "b-com": {
      heroTitle: "Bachelor of Commerce (BCOM)",
      duration: "3 Years",
      mode: "Online",
      overview: "Sikkim Manipal University offers a three-year Online B.Com programme structured across six semesters covering accounting, finance, management, taxation, auditing, and business research.",
      highlights: [
        "UGC-entitled online programme with 24/7 access to study materials",
        "Covers GST, auditing practices, financial reporting standards, and strategic financial management",
        "Integrated skill development in communication, leadership, and digital fluency",
        "Project work and research methodology in the final semester"
      ],
      eligibility: ["10+2 or equivalent qualification (AIU equivalence certificate required for foreign education)."],
      fees: {
        applicationFee: "₹500",
        totalFee: "Indian & Nepalese Nationals: ₹75,000 | Other Nationals: $1,020",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    ba: {
      heroTitle: "Bachelor of Arts",
      duration: "3 Years",
      mode: "Online",
      overview: "Sikkim Manipal University (SMU) offers a three-year Online BA programme integrating key subjects from English, Political Science, and Sociology across six semesters.",
      highlights: [
        "Covers literature, political systems, society, environmental studies, and digital fluency",
        "Video lectures, digital study materials, virtual classrooms, and discussion forums",
        "Focus on communication, analytical thinking, and critical reasoning"
      ],
      eligibility: ["10+2 or diploma with at least 40% aggregate marks (35% for reserved categories)."],
      fees: { applicationFee: "₹500", totalFee: "₹75,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mcom: {
      heroTitle: "Master of Commerce",
      duration: "2 Years",
      mode: "Online",
      overview: "Sikkim Manipal University (SMU) offers a two-year Online M.Com programme across four semesters (80 credits) covering corporate accounting, financial management, marketing, business laws, and strategic management.",
      highlights: [
        "Elective options in Finance and Marketing",
        "Research methodology, statistical analysis, and project work component",
        "24x7 digital learning resources and academic mentoring"
      ],
      specializations: ["Finance", "Marketing"],
      eligibility: ["10+2 and graduation with minimum 50% aggregate marks (45% for reserved categories)."],
      fees: { applicationFee: "₹500", totalFee: "₹75,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration",
      duration: "2 Years",
      mode: "Online",
      overview: "The SMU Online MBA is a two-year (102 credits) postgraduate programme across four semesters featuring a dual specialization option across six key business domains.",
      highlights: [
        "Dual specialization option: choose two specializations from Marketing, Finance, HRM, Systems, Operations & Supply Chain Management, and Healthcare",
        "Covers research methodology, project work, and practical business applications",
        "Live and recorded classes designed for working professionals"
      ],
      specializations: [
        "Marketing",
        "Finance",
        "Human Resource Management",
        "Systems",
        "Operations & Supply Chain Management",
        "Healthcare"
      ],
      eligibility: ["Bachelor’s degree with minimum 50% marks (45% reserved)."],
      fees: { applicationFee: "₹500", totalFee: "₹1,10,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mca: {
      heroTitle: "Master of Computer Applications",
      duration: "2 Years",
      mode: "Online",
      overview: "The Online MCA from SMU is a two-year (80 credits) postgraduate programme covering Java, Python, DBMS, OS, computer networks, and software engineering with hands-on labs.",
      highlights: [
        "Hands-on programming labs and final project",
        "Elective specializations in Cloud Computing, Data Warehousing & Data Mining, Machine Learning, or Distributed Systems & Grid Computing",
        "100% online learning with live and recorded lectures"
      ],
      specializations: [
        "Cloud Computing",
        "Data Warehousing & Data Mining",
        "Machine Learning",
        "Distributed Systems & Grid Computing"
      ],
      eligibility: [
        "10+2+3-year bachelor’s degree in CA/CS/IT with at least 50% marks (45% reserved). Graduates from other streams are eligible with compulsory Semester 1 bridge courses in Fundamentals of Computer/IT and Mathematics."
      ],
      fees: { applicationFee: "₹500", totalFee: "₹98,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "ma-english": {
      heroTitle: "Master of Arts in English",
      duration: "2 Years",
      mode: "Online",
      overview: "The Online MA in English offered by SMU is a two-year postgraduate program covering drama, poetry, fiction, literary theory, and specialized global literatures culminating in a dissertation.",
      highlights: [
        "UGC-entitled postgraduate degree with AI-enabled LMS",
        "Covers American, Indian, Diaspora, Post-Colonial, and World Literature",
        "Research-focused dissertation in the final semester"
      ],
      specializations: ["American Literature", "Indian Literature", "Post-Colonial Literature", "World Literature"],
      eligibility: ["10+2+3-year bachelor’s degree from a recognized university or AIU-equivalent qualification."],
      fees: { applicationFee: "₹500", totalFee: "Indian: ₹75,000 | International: $980", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "ma-political-science": {
      heroTitle: "Master of Arts in Political Science",
      duration: "2 Years",
      mode: "Online",
      overview: "The Online MA in Political Science offered by SMU provides a comprehensive understanding of Indian politics, Western political thought, international relations, public policy, and Indo-Pacific geopolitics.",
      highlights: [
        "UGC-entitled online master’s degree with AI-enabled LMS",
        "Covers political theory, governance, international relations, and public policy",
        "Includes research methodology training, dissertation, and viva voce in final semester"
      ],
      specializations: ["Indian Politics", "Western Political Thought", "International Relations", "Public Policy"],
      eligibility: ["10+2+3-year bachelor’s degree from a recognized university."],
      fees: { applicationFee: "₹500", totalFee: "Indian: ₹75,000 | International: $980", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "ma-sociology": {
      heroTitle: "Master of Arts in Sociology",
      duration: "2 Years",
      mode: "Online",
      overview: "The MA in Sociology at SMU is a two-year (80 credits) postgraduate programme exploring classical and contemporary sociological theories, Indian society, globalization, and social movements.",
      highlights: [
        "UGC-entitled online postgraduate degree across four semesters",
        "In-depth study of Indian society, globalization, ethnicity, and social movements",
        "Includes research methodology and final semester dissertation"
      ],
      specializations: ["Sociological Theories", "Indian Society", "Globalization", "Social Movements"],
      eligibility: ["10+2+3-year bachelor’s degree from a recognized university."],
      fees: { applicationFee: "₹500", totalFee: "Indian: ₹75,000 | International: $980", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "amity-university": {
    "b-com": {
      heroTitle: "Bachelor of Commerce (B.Com)",
      duration: "3 Years",
      mode: "Online",
      overview: "Amity University Online B.Com and B.Com (Honours) programmes provide a strong foundation in business, economics, and commercial practices blending academic learning with professional skill development.",
      highlights: [
        "UGC-entitled online degree program (3 years / 6 semesters)",
        "Options: B.Com (General), B.Com (Honours), and B.Com in International Finance & Accounting",
        "Dedicated program managers, live sessions, and project work"
      ],
      specializations: [
        "B.Com (General)",
        "B.Com (Honours)",
        "B.Com with Specialization in International Finance & Accounting"
      ],
      eligibility: ["10th & 12th formal schooling (O/A level + AIU equivalence for foreign education)."],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "B.Com: ₹1,15,000 | B.Com Hons: ₹1,75,000 | B.Com IF & A: ₹2,75,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    bba: {
      heroTitle: "Bachelor of Business Administration (BBA)",
      duration: "3 Years",
      mode: "Online",
      overview: "Amity University Online BBA combines core business functions with industry-integrated programmes developed with HCLTech and KPMG.",
      highlights: [
        "UGC-entitled online degree with global recognition",
        "Tracks: BBA (General), BBA in Data Analytics (HCLTech), and BBA with 13-week Business Analytics Certificate (KPMG)",
        "Career services, placement support, and corporate expert sessions"
      ],
      specializations: [
        "BBA (General)",
        "BBA with Data Analytics (HCLTech)",
        "BBA with Business Analytics Certificate (KPMG)"
      ],
      eligibility: ["10th & 12th formal schooling (O/A level + AIU equivalence for foreign education)."],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "BBA: ₹1,99,000 | BBA KPMG BAP: ₹2,30,000 | BBA HCLTech Data Analytics: ₹2,50,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    bca: {
      heroTitle: "Bachelor of Computer Applications (BCA)",
      duration: "3 Years",
      mode: "Online",
      overview: "Amity University Online BCA is a 3-year UGC-entitled degree accredited by WASC (USA), QAA (UK), and WES, featuring industry tracks with HCLTech, KPMG, and TCS iON plus 24/7 AI assistant AI-PROF. AMI.",
      highlights: [
        "Accredited by WASC (USA), QAA (UK), and WES (Canada/USA)",
        "Industry tracks with HCLTech, KPMG (14-week Applied Data Engineering), and TCS iON",
        "24/7 AI-PROF. AMI academic assistant, virtual job fairs, and 1:1 mentorship"
      ],
      specializations: [
        "BCA (General)",
        "Data Analytics (TCS iON)",
        "Cloud & Security (TCS iON)",
        "Software Engineering (HCLTech)",
        "Applied Data Engineering (KPMG)",
        "Data Engineering (HCLTech)",
        "FinTech"
      ],
      eligibility: ["10th & 12th formal schooling (AIU equivalence for foreign students)."],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "BCA: ₹1,75,000 | KPMG ADE: ₹2,30,000 | HCLTech / TCS iON tracks: ₹2,50,000 | FinTech: ₹2,75,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    ba: {
      heroTitle: "Bachelor of Arts (BA)",
      duration: "3 Years",
      mode: "Online",
      overview: "Amity University Online BA offers tracks across General BA, Hindi Medium, Journalism & Mass Communication, English, Sociology, Political Science, and Regional Languages.",
      highlights: [
        "Accredited by WASC (USA), QAA (UK), and WES",
        "Includes web-proctored exams and placement drives",
        "Available in English, Hindi Medium, and Regional Languages (Malayalam, Tamil, Telugu, Kannada)"
      ],
      specializations: [
        "B.A. (General)",
        "B.A. (General) - Hindi Medium",
        "B.A. in Journalism & Mass Communication",
        "English",
        "Sociology",
        "Political Science",
        "Regional Languages"
      ],
      eligibility: ["10th & 12th formal schooling (AIU equivalence for foreign students)."],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "BA: ₹1,15,000 | BA Hindi Medium: ₹90,000 | BA JMC: ₹1,90,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration (MBA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Amity University Online MBA is a prestigious 2-year postgraduate programme accredited by WASC (USA), QAA (UK), and ACBSP (USA), offering 20+ specializations including ACCA International Finance, Hospital & Healthcare (Medvarsity & Apollo), and Dual Specialization.",
      highlights: [
        "Global Accreditations: WASC (USA), QAA (UK), and ACBSP (USA)",
        "22 Specialisations including ACCA (UK), Hospital & Healthcare (Medvarsity & Apollo), Dual Specialization, Data Science, Digital Marketing, and HR Analytics",
        "Audiobooks, live faculty lectures, web-proctored exams, and global alumni network"
      ],
      specializations: [
        "MBA (General)",
        "International Finance (ACCA)",
        "Hospital & Healthcare Management",
        "Dual Specialization",
        "Business Analytics",
        "Data Science",
        "Digital Marketing",
        "Finance & Accounting",
        "Human Resource Management",
        "HR Analytics",
        "Global Finance Market",
        "Operations & Production",
        "International Business",
        "IT Management"
      ],
      eligibility: [
        "Graduation in any discipline with at least 40% marks (or qualifying test if below 40%). English proficiency mandatory. Foreign degree holders need AIU equivalence."
      ],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "MBA: ₹2,25,000 | MBA ACCA / Dual / HHM: ₹3,29,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS,
      certificates: [
        {
          id: "amity-mba-sample",
          title: "Master of Business Administration — Sample Degree",
          image: "/assets/cert-amity-mba.jpeg",
          caption: "Sample certificate awarded on successful completion of the Amity University Online MBA programme."
        }
      ]
    },
    mca: {
      heroTitle: "Master of Computer Applications (MCA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Amity University Online MCA offers industry-endorsed tracks with HCLTech, TCS iON, and eCornell Blockchain certification, plus remote internships and placement support.",
      highlights: [
        "Global Recognition: WASC (USA), QAA (UK), and WES",
        "Tracks in Blockchain (eCornell), AR & VR (TCS iON), ML (TCS iON), Cyber Security (HCLTech), Software Engineering (HCLTech), and FinTech & AI",
        "Remote internship opportunities and 1:1 sessions with industry experts"
      ],
      specializations: [
        "MCA (General)",
        "Blockchain Technology (eCornell)",
        "AR & VR (TCS iON)",
        "Machine Learning (TCS iON)",
        "Machine Learning & AI",
        "Cyber Security (HCLTech)",
        "Software Engineering (HCLTech)",
        "FinTech & AI"
      ],
      eligibility: ["Graduation in any discipline with at least 40% marks (or university qualifying test)."],
      fees: {
        applicationFee: "₹1,100",
        totalFee: "MCA: ₹1,99,000 | Cyber Security / Software Eng / ML & AI / FinTech & AI: ₹2,75,000",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "msc-ds": {
      heroTitle: "M.Sc Data Science",
      duration: "2 Years",
      mode: "Online",
      overview: "Amity University Online M.Sc Data Science (NAAC A+ accredited) equips learners with data analysis, statistical modeling, and machine learning expertise supported by 500+ hiring partners and AI-PROF. AMI.",
      highlights: [
        "NAAC A+ Accredited UGC-entitled postgraduate degree",
        "Access to AI-PROF. AMI powered by ChatGPT-4 for 24/7 doubt-clearing",
        "Placement assistance through 500+ hiring partners and 1:1 mentorship"
      ],
      specializations: ["Data Analysis", "Machine Learning", "Statistical Modeling", "Business Intelligence"],
      eligibility: ["Graduation in any discipline with at least 40% marks (or qualifying test)."],
      fees: { applicationFee: "₹1,100", totalFee: "₹2,75,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mcom: {
      heroTitle: "Master of Commerce (M.Com)",
      duration: "2 Years",
      mode: "Online",
      overview: "Amity University Online M.Com bridges financial theory with corporate finance, banking, capital markets, and FinTech (featuring certification from Wharton).",
      highlights: [
        "Accredited by WASC (USA), QAA (UK), and WES",
        "Specialisations in Financial Management and FinTech (with Wharton certification)",
        "Virtual job fairs, career counselling, and placement assistance"
      ],
      specializations: ["Financial Management", "FinTech (with Wharton Certification)"],
      eligibility: ["Graduation in any discipline with at least 40% marks (or qualifying test)."],
      fees: { applicationFee: "₹1,100", totalFee: "M.Com Financial Management: ₹1,50,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    ma: {
      heroTitle: "Master of Arts (MA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Amity University Online MA offers UGC-entitled postgraduate programmes in Journalism & Mass Communication and Public Policy & Governance.",
      highlights: [
        "Accredited by WASC (USA), QAA (UK), and WES",
        "Tracks in Journalism & Mass Communication and Public Policy & Governance",
        "Interactive online courses, digital libraries, and web-proctored exams"
      ],
      specializations: ["Journalism & Mass Communication", "Public Policy & Governance"],
      eligibility: ["Graduation in any discipline with at least 40% marks (or qualifying test)."],
      fees: { applicationFee: "₹1,100", totalFee: "MA JMC: ₹1,90,000 | MA PPG: ₹1,50,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "dy-patil-pune": {
    bba: {
      heroTitle: "Bachelor of Business Administration (BBA)",
      duration: "3 Years (4 Years Honours available)",
      mode: "Online / Flexible Learning",
      overview: "Dr. D. Y. Patil Vidyapeeth, Pune offers a 3-year BBA (and 4-year BBA Honours) structured across six to eight semesters covering marketing, finance, HR, economics, and entrepreneurship.",
      highlights: [
        "Option for 3-Year BBA (6 semesters) or 4-Year BBA Honours (8 semesters with project & viva)",
        "Recorded lectures, webinars, presentations, and virtual classrooms",
        "Case-based learning and industry interactions"
      ],
      eligibility: ["HSC (10+2) or equivalent in any stream with English as one of the subjects."],
      fees: {
        applicationFee: "None",
        totalFee: "Indian (3 Yrs): ₹1,45,400 | Indian (4 Yrs): ₹1,92,400 | International (3 Yrs): $2,800 | (4 Yrs): $3,700",
        paymentModes: NO_COST_EMI
      },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration (MBA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Dr. D. Y. Patil Vidyapeeth, Pune (UGC-approved & NAAC A++ accredited) offers a two-year Online MBA across 15 specializations with live classes, e-library, and placement assistance.",
      highlights: [
        "UGC-approved and NAAC A++ accredited university",
        "15 Specializations including Marketing, Finance, HR, IT, Business Analytics, Digital Marketing, Fintech, Agribusiness, Blockchain, AI & ML, Supply Chain, and Hospital & Healthcare",
        "Placement assistance, career guidance, and industry networking"
      ],
      specializations: [
        "Marketing",
        "Finance",
        "Human Resource Management",
        "Business Analytics",
        "Digital Marketing",
        "Fintech",
        "AI & Machine Learning",
        "Logistics & Supply Chain",
        "Hospital & Healthcare Management"
      ],
      eligibility: ["Bachelor’s degree with minimum 50% aggregate marks (45% for reserved categories)."],
      fees: { applicationFee: "None", totalFee: "Indian: ₹1,89,400 | International: $3,600", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    "mba-wx": {
      heroTitle: "MBA WX (MBA for Working Professionals)",
      duration: "24 Months",
      mode: "Online",
      overview: "Offered in collaboration with IFC France and Media School International, MBA WX is a 24-month postgraduate programme for professionals with 3+ years of experience, awarding dual international certification.",
      highlights: [
        "Dual International Certification with IFC France and Media School International",
        "Learn from international faculty with global business insights",
        "Specializations in Marketing, HR, FinTech, AI & ML, Business Analytics, Digital Marketing, and Supply Chain"
      ],
      specializations: ["Marketing", "HR", "FinTech", "AI & Machine Learning", "Business Analytics", "Digital Marketing", "Supply Chain Management"],
      eligibility: ["Bachelor’s degree with 50% marks (45% reserved), minimum 3 years work experience, and personal interview."],
      fees: { applicationFee: "None", totalFee: "Indian: ₹2,50,000 | International: $4,780", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mca: {
      heroTitle: "Master of Computer Applications (MCA)",
      duration: "2 Years",
      mode: "Online",
      overview: "The 2-year Online MCA at Dr. D. Y. Patil Vidyapeeth, Pune focuses on software development, data science, cloud computing, AI, and cybersecurity—including free edX global certifications from Harvard, Columbia, NYU, UW, and MIT.",
      highlights: [
        "100% online programme with virtual labs, coding assignments, and simulations",
        "Access to edX certifications from Harvard, Columbia, NYU, UW, and MIT at no additional charge",
        "Resume building, mock interviews, and placement assistance"
      ],
      eligibility: ["Bachelor’s degree in any discipline (preferably with Maths at 10+2 or graduation) with 50% marks (45% reserved)."],
      fees: { applicationFee: "None", totalFee: "Indian: ₹1,40,000 | International: $2,700", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    cpdm: {
      heroTitle: "Certificate Programme in Digital Marketing (CPDM)",
      duration: "6 Months",
      mode: "Online",
      overview: "A 6-month (20 academic credits / ~300 hours) online certification covering SEO, social media marketing, integrated marketing communication, and performance marketing.",
      highlights: [
        "20 academic credits and ~300 hours of practical learning",
        "Covers SEO, Social Media Marketing, Integrated Marketing Communication, and Digital Strategies",
        "Prepares learners for Digital Marketing Executive, SEO Specialist, and Performance Marketer roles"
      ],
      eligibility: ["Graduate or Diploma holder from a recognized/approved board or university."],
      fees: { applicationFee: "None", totalFee: "Indian: ₹28,000 | International: $625", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    cphahm: {
      heroTitle: "Certificate Programme in Hospital and Healthcare Management (CPHAHM)",
      duration: "6 Months",
      mode: "Online",
      overview: "A 6-month (20 academic credits) online certification programme building foundational skills in hospital operations, healthcare services marketing, quality management, and legal aspects.",
      highlights: [
        "20 academic credits focused on hospital and healthcare administration",
        "Covers hospital operations, quality management, and legal aspects of healthcare",
        "Continuous assessment with assignments and term-end evaluation"
      ],
      eligibility: ["Graduate or Diploma holder from a recognized/approved board or university."],
      fees: { applicationFee: "None", totalFee: "Indian: ₹28,000 | International: $625", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  },
  "bennet-university": {
    bba: {
      heroTitle: "Bachelor of Business Administration (BBA)",
      duration: "3 Years",
      mode: "Online",
      overview: "Bennett University (Times Group legacy) offers a 3-year Online BBA across six semesters combining conceptual depth with application-oriented learning, projects, and capstone experiences.",
      highlights: [
        "100% online with live sessions for flexible learning",
        "UGC-entitled degree equivalent to on-campus programmes",
        "Case-based learning, projects, and capstone for hands-on experience"
      ],
      eligibility: ["10+2 education (AIU equivalence required for applicants educated outside India)."],
      fees: { applicationFee: "INR 11,500", totalFee: "INR 1,50,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    },
    mba: {
      heroTitle: "Master of Business Administration (MBA)",
      duration: "2 Years",
      mode: "Online",
      overview: "Bennett University offers a 2-year Online MBA (NAAC A+ accredited) integrating business simulations, case studies, and live interactive sessions across six high-demand specialisations.",
      highlights: [
        "UGC-entitled MBA from a NAAC A+ accredited university",
        "Application-led pedagogy with business simulations and research projects",
        "Specialisations in Business Analytics, Media Management, Sales & Marketing, Finance, HRM, and Logistics & Supply Chain Management"
      ],
      specializations: [
        "Business Analytics",
        "Media Management",
        "Sales & Marketing",
        "Finance",
        "Human Resource Management",
        "Logistics & Supply Chain Management"
      ],
      eligibility: ["Graduation in any discipline from a UGC-recognised university with minimum 50% aggregate marks and English as medium of instruction."],
      fees: { applicationFee: "INR 11,500", totalFee: "INR 2,10,000", paymentModes: NO_COST_EMI },
      scholarships: STANDARD_SCHOLARSHIPS
    }
  }
};

export function getUniversityBySlug(slug) {
  return UNIVERSITIES.find((u) => u.slug === slug) || null;
}

export function getCoursesForUniversity(university) {
  if (!university) return [];
  const map = new Map(COURSES.map((c) => [c.id, c]));
  return university.courseIds.map((id) => map.get(id)).filter(Boolean);
}

export function getUniversitiesForCourse(courseId) {
  return UNIVERSITIES.filter((u) => u.courseIds.includes(courseId));
}

export function getUniversitiesByCategory(categoryId) {
  if (!categoryId || categoryId === "all") return UNIVERSITIES;
  const allowedCategories = CATEGORY_MAP[categoryId] || [];
  const matchingCourseIds = new Set(
    COURSES.filter((c) => allowedCategories.includes(c.category)).map((c) => c.id)
  );
  return UNIVERSITIES.filter((u) => u.courseIds.some((id) => matchingCourseIds.has(id)));
}

export function getUniversityCourseDetail(universitySlug, courseSlug) {
  return UNIVERSITY_COURSE_DETAILS[universitySlug]?.[courseSlug] || null;
}
