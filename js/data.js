/**
 * OFFICE OF THE DIRECTOR — MOCK INSTITUTIONAL LEADERSHIP DATA
 * All names, metrics, initiatives, and credentials below are illustrative mock data
 * structured for a Director / Principal profile of an engineering and science institute.
 */

window.DIRECTOR_DATA = {
  initiatives: [
    {
      id: "centres-of-excellence",
      number: "01",
      category: "research",
      categoryLabel: "Research & Innovation",
      year: "2026",
      department: "R&D Directorate",
      role: "Chief Patron & Program Chair",
      title: "Interdisciplinary Centres of Excellence in Clean Energy & AI",
      summary:
        "Established five funded research laboratories connecting faculty scholars, doctoral fellows, and industry partners to solve regional energy, robotics, and smart-mobility challenges.",
      impact: "₹18.4 Cr Grants · 42 Active Patents",
      tags: ["Clean Energy", "Applied AI", "Faculty Research", "Industry Labs"],
      metrics: [
        { value: "5", label: "Research Centres" },
        { value: "₹18.4 Cr", label: "Sponsored Grants" },
        { value: "42", label: "Patents Filed" }
      ],
      challenge:
        "Academic departments historically operated in isolated silos, limiting interdisciplinary grant eligibility and slowing the translation of laboratory discoveries into real-world prototypes.",
      approach:
        "Unified research governance under shared instrumentation hubs, introduced seed-funding cycles for cross-department teams, and established formal intellectual property facilitation cells.",
      outcomes: [
        "Increased peer-reviewed Q1/Q2 journal publications by 64% over three academic cycles.",
        "Launched 11 joint industry-funded doctoral fellowships across engineering branches.",
        "Transitioned 9 student-faculty prototypes into technology transfer discussions."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <circle cx="110" cy="95" r="46" stroke="var(--accent-gold)" stroke-width="1.5" stroke-dasharray="4 4" />
          <circle cx="110" cy="95" r="24" fill="var(--navy)" fill-opacity="0.12" stroke="var(--navy)" stroke-width="1.5" />
          <circle cx="110" cy="95" r="6" fill="var(--accent-gold)" />
          <rect x="190" y="38" width="194" height="28" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <rect x="204" y="48" width="96" height="8" rx="2" fill="var(--navy)" opacity="0.82" />
          <rect x="312" y="48" width="56" height="8" rx="2" fill="var(--accent-gold)" />
          <rect x="190" y="80" width="194" height="28" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <rect x="204" y="90" width="118" height="8" rx="2" fill="var(--navy)" opacity="0.55" />
          <rect x="334" y="90" width="34" height="8" rx="2" fill="var(--accent-gold)" opacity="0.7" />
          <rect x="190" y="122" width="194" height="28" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <path d="M204 142 L242 132 L278 138 L322 128 L368 134" stroke="var(--accent-gold)" stroke-width="2" stroke-linecap="round" />
        </svg>`
    },
    {
      id: "outcome-curriculum",
      number: "02",
      category: "accreditation",
      categoryLabel: "Accreditation & Quality",
      year: "2025",
      department: "Academic Council",
      role: "Chair, Board of Studies",
      title: "Outcome-Based Curriculum & Institutional Accreditation Renewal",
      summary:
        "Led a comprehensive academic audit integrating NEP-aligned multidisciplinary minors, experiential capstone credits, and continuous quality assurance benchmarks.",
      impact: "A++ Mock Grade · 96% Attainment",
      tags: ["NEP Alignment", "Outcome-Based Ed", "Quality Audit", "Academic Council"],
      metrics: [
        { value: "A++", label: "Mock Institutional Rating" },
        { value: "96%", label: "CO-PO Attainment" },
        { value: "14", label: "New Honours Tracks" }
      ],
      challenge:
        "Rapid shifts in engineering practice required replacing lecture-heavy syllabi with measurable competency outcomes, flexible credit pathways, and transparent assessment rubrics.",
      approach:
        "Constituted faculty review committees across all departments, mapped every course to verifiable industry and research competencies, and digitized internal quality assurance reporting.",
      outcomes: [
        "Secured exemplary mock institutional accreditation renewal across all evaluation criteria.",
        "Introduced mandatory design-thinking and ethics modules for every undergraduate cohort.",
        "Reduced academic compliance reporting turnaround from weeks to structured quarterly dashboards."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <rect x="34" y="34" width="142" height="122" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="52" y="54" width="106" height="10" rx="2" fill="var(--navy)" opacity="0.85" />
          <rect x="52" y="76" width="84" height="6" rx="2" fill="var(--text-muted)" opacity="0.45" />
          <rect x="52" y="92" width="96" height="6" rx="2" fill="var(--text-muted)" opacity="0.45" />
          <rect x="52" y="108" width="76" height="6" rx="2" fill="var(--text-muted)" opacity="0.45" />
          <rect x="52" y="128" width="60" height="14" rx="7" fill="var(--accent-gold)" opacity="0.2" stroke="var(--accent-gold)" />
          <rect x="200" y="34" width="186" height="122" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="220" y="114" width="24" height="24" rx="2" fill="var(--navy)" opacity="0.35" />
          <rect x="258" y="94" width="24" height="44" rx="2" fill="var(--navy)" opacity="0.58" />
          <rect x="296" y="74" width="24" height="64" rx="2" fill="var(--navy)" opacity="0.82" />
          <rect x="334" y="54" width="24" height="84" rx="2" fill="var(--accent-gold)" />
          <line x1="214" y1="138" x2="368" y2="138" stroke="var(--border-strong)" stroke-width="1" />
        </svg>`
    },
    {
      id: "incubation-ecosystem",
      number: "03",
      category: "industry",
      categoryLabel: "Industry & Incubation",
      year: "2025",
      department: "Innovation & Incubation Cell",
      role: "Advisory Chair",
      title: "Campus Incubation & Deep-Tech Entrepreneurship Ecosystem",
      summary:
        "Mentored the expansion of the institute's pre-incubation studio, connecting student innovators with seed grants, patent counsel, and global corporate R&D partners.",
      impact: "28 Startups Incubated · 65+ MoUs",
      tags: ["Incubation", "Startups", "Industry MoUs", "Seed Mentorship"],
      metrics: [
        { value: "28", label: "Ventures Incubated" },
        { value: "65+", label: "Active Industry MoUs" },
        { value: "320+", label: "Student Innovators" }
      ],
      challenge:
        "Promising undergraduate capstone projects frequently ended at graduation without prototyping support, business mentorship, or structured pathways to market validation.",
      approach:
        "Institutionalized semester-long venture fellowships, rapid-prototyping maker spaces, angel/alumni mentoring clinics, and outcome-tracked corporate partnership charters.",
      outcomes: [
        "Helped 28 student and faculty teams incorporate mock deep-tech and social enterprises.",
        "Established 12 industry-sponsored capstone innovation challenges annually.",
        "Hosted the Annual National Innovation Conclave with 1,800+ participating scholars."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <line x1="88" y1="95" x2="210" y2="55" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="88" y1="95" x2="210" y2="135" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="210" y1="55" x2="332" y2="95" stroke="var(--accent-gold)" stroke-width="1.5" />
          <line x1="210" y1="135" x2="332" y2="95" stroke="var(--accent-gold)" stroke-width="1.5" />
          <rect x="44" y="69" width="88" height="52" rx="6" fill="var(--surface)" stroke="var(--navy)" stroke-width="1.5" />
          <rect x="166" y="31" width="88" height="48" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="166" y="111" width="88" height="48" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="288" y="69" width="88" height="52" rx="6" fill="var(--navy)" />
          <circle cx="88" cy="95" r="8" fill="var(--accent-gold)" />
          <circle cx="210" cy="55" r="6" fill="var(--navy)" />
          <circle cx="210" cy="135" r="6" fill="var(--navy)" />
          <circle cx="332" cy="95" r="8" fill="var(--accent-gold)" />
        </svg>`
    },
    {
      id: "student-scholars",
      number: "04",
      category: "student",
      categoryLabel: "Student Development",
      year: "2024",
      department: "Office of Student Affairs",
      role: "Director & Chief Mentor",
      title: "Merit Scholarships, Global Exchange & Ethics Fellowship",
      summary:
        "Instituted an inclusive merit-cum-means scholarship corpus alongside structured international semester exchanges and community-engineering outreach programs.",
      impact: "480+ Scholars · 16 Partner Universities",
      tags: ["Scholarships", "Global Exchange", "Community Outreach", "Mentorship"],
      metrics: [
        { value: "480+", label: "Annual Scholarships" },
        { value: "16", label: "Global Partner Institutes" },
        { value: "94%", label: "Placement & Higher Ed" }
      ],
      challenge:
        "First-generation engineering learners required stronger financial safety nets, research mentorship, and global exposure to compete equitably on international stages.",
      approach:
        "Partnered with alumni trusts to grow endowment scholarships, created faculty advisor cohorts for every entering class, and introduced credit-bearing rural engineering internships.",
      outcomes: [
        "Expanded institutional tuition scholarships by 115% for meritorious first-generation learners.",
        "Doubled outbound student participation in international summer research fellowships.",
        "Delivered 30+ student-led rural clean-water and digital-literacy outreach camps."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <path d="M58 140 Q135 50 210 95 T362 56" stroke="var(--navy)" stroke-width="2" fill="none" />
          <path d="M58 152 Q135 90 210 120 T362 84" stroke="var(--accent-gold)" stroke-width="1.6" stroke-dasharray="4 4" fill="none" />
          <circle cx="58" cy="140" r="6" fill="var(--navy)" />
          <circle cx="210" cy="95" r="7" fill="var(--accent-gold)" />
          <circle cx="362" cy="56" r="6" fill="var(--navy)" />
          <rect x="58" y="34" width="110" height="22" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <rect x="70" y="42" width="76" height="6" rx="2" fill="var(--accent-gold)" opacity="0.8" />
        </svg>`
    },
    {
      id: "digital-campus",
      number: "05",
      category: "accreditation",
      categoryLabel: "Accreditation & Quality",
      year: "2024",
      department: "Institutional Governance",
      role: "Steering Committee Chair",
      title: "Transparent E-Governance & Green Smart Campus Initiative",
      summary:
        "Modernized academic records, library access, and campus sustainability metrics—achieving solar-powered operations and paperless examination workflows.",
      impact: "1.2 MW Solar · 82% Less Paper",
      tags: ["Green Campus", "E-Governance", "Digital Library", "Sustainability"],
      metrics: [
        { value: "1.2 MW", label: "Rooftop Solar Capacity" },
        { value: "82%", label: "Paper Workflow Reduction" },
        { value: "100%", label: "Digital Library Access" }
      ],
      challenge:
        "Legacy paper-based administration slowed student services, while rising campus energy demand underscored the need for measurable environmental stewardship.",
      approach:
        "Deployed integrated academic ERP modules, transitioned examination evaluations to audited digital workflows, and commissioned rainwater harvesting and solar microgrid installations.",
      outcomes: [
        "Offset 62% of daytime campus electricity consumption via rooftop solar arrays.",
        "Cut student transcript and verification turnaround from 10 days to 24 hours.",
        "Earned mock Gold certification for sustainable institutional campus planning."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <rect x="34" y="34" width="352" height="24" rx="4" fill="var(--surface)" stroke="var(--border)" />
          <rect x="46" y="42" width="120" height="8" rx="2" fill="var(--navy)" />
          <rect x="34" y="70" width="110" height="86" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="155" y="70" width="110" height="86" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="276" y="70" width="110" height="86" rx="6" fill="var(--navy)" />
          <circle cx="89" cy="108" r="18" stroke="var(--accent-gold)" stroke-width="2" />
          <rect x="175" y="120" width="70" height="8" rx="2" fill="var(--navy)" opacity="0.7" />
          <rect x="175" y="102" width="52" height="8" rx="2" fill="var(--accent-gold)" />
          <path d="M298 124 L318 104 L334 116 L360 88" stroke="var(--accent-gold)" stroke-width="2.2" stroke-linecap="round" />
        </svg>`
    },
    {
      id: "faculty-fdp",
      number: "06",
      category: "research",
      categoryLabel: "Research & Innovation",
      year: "2023",
      department: "Faculty Development Centre",
      role: "Program Director",
      title: "National Faculty Development & Pedagogical Leadership Series",
      summary:
        "Curated residential workshops equipping educators with modern laboratory pedagogy, research grant writing skills, and ethical AI integration strategies.",
      impact: "1,100+ Faculty Trained · 48 Sessions",
      tags: ["Faculty Training", "Pedagogy", "Grant Writing", "Higher Education"],
      metrics: [
        { value: "1,100+", label: "Educators Trained" },
        { value: "48", label: "National Workshops" },
        { value: "4.9/5", label: "Participant Rating" }
      ],
      challenge:
        "Emerging technologies evolved faster than traditional teaching toolkits, leaving educators seeking structured peer guidance on applied labs and research supervision.",
      approach:
        "Collaborated with national science academies and partner institutes to deliver hands-on workshops, open-access teaching repositories, and cross-campus mentorship pairs.",
      outcomes: [
        "Trained faculty representatives from 85+ partnering engineering and polytechnic colleges.",
        "Published an open institutional handbook on ethical classroom technology adoption.",
        "Boosted competitive external research proposal submissions by 48%."
      ],
      svgIcon: `
        <svg class="initiative-diagram" viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="8" width="404" height="174" rx="8" fill="var(--bg-muted)" stroke="var(--border)" />
          <rect x="44" y="42" width="150" height="106" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="64" y="64" width="110" height="10" rx="2" fill="var(--navy)" />
          <rect x="64" y="84" width="90" height="6" rx="2" fill="var(--accent-gold)" />
          <rect x="64" y="102" width="102" height="6" rx="2" fill="var(--text-muted)" opacity="0.4" />
          <rect x="64" y="116" width="84" height="6" rx="2" fill="var(--text-muted)" opacity="0.4" />
          <rect x="216" y="42" width="160" height="48" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <rect x="216" y="100" width="160" height="48" rx="6" fill="var(--surface)" stroke="var(--accent-gold)" />
          <circle cx="242" cy="66" r="10" fill="var(--navy)" opacity="0.16" stroke="var(--navy)" />
          <circle cx="242" cy="124" r="10" fill="var(--accent-gold)" opacity="0.22" stroke="var(--accent-gold)" />
        </svg>`
    }
  ],

  pillars: [
    {
      step: "01",
      title: "Academic Rigor & Curiosity",
      subtitle: "PILLAR I — FOUNDATIONAL SCHOLARSHIP",
      description:
        "Cultivating a disciplined classroom culture where first-principles inquiry, analytical clarity, and interdisciplinary curiosity prepare learners to solve unforeseen national challenges.",
      priorities: [
        "Outcome-based syllabi reviewed annually with industry councils",
        "Hands-on laboratory learning embedded from the first semester",
        "Dedicated faculty mentorship circles for every academic cohort",
        "Transparent continuous evaluation and academic integrity charters"
      ]
    },
    {
      step: "02",
      title: "Research, Patents & Incubation",
      subtitle: "PILLAR II — FROM DISCOVERY TO IMPACT",
      description:
        "Empowering faculty and students to transform theoretical insight into deployable prototypes, peer-reviewed publications, and socially responsible startups through structured incubation.",
      priorities: [
        "Seed grants for cross-department faculty and student research teams",
        "In-house intellectual property and patent filing facilitation cell",
        "Shared centres of excellence in clean energy, AI, and manufacturing",
        "Direct mentorship linkage with campus incubation centres"
      ]
    },
    {
      step: "03",
      title: "Values, Ethics & Inclusion",
      subtitle: "PILLAR III — CHARACTER BEFORE CREDENTIALS",
      description:
        "Education attains true purpose when technical mastery serves humanity. We foster inclusive access, ethical responsibility, environmental stewardship, and civic leadership.",
      priorities: [
        "Merit-cum-means scholarships supporting first-generation scholars",
        "Community engineering fellowships addressing rural infrastructure",
        "Zero-tolerance dignity, safety, and equal opportunity governance",
        "Campus-wide renewable energy and sustainability commitments"
      ]
    },
    {
      step: "04",
      title: "Transparent Governance",
      subtitle: "PILLAR IV — INSTITUTIONAL EXCELLENCE",
      description:
        "Building enduring academic institutions demands participative decision-making, fiscal prudence, digital transparency, and measurable accountability across every administrative office.",
      priorities: [
        "Quarterly institutional KPI dashboards shared with governing boards",
        "Paperless digital examination, admission, and archive workflows",
        "Independent external academic and financial audit readiness",
        "Open stakeholder dialogue across alumni, parents, and faculty"
      ]
    }
  ],

  portfolioDomains: [
    {
      id: "leadership",
      code: "PORTFOLIO // 01",
      title: "Institutional Governance & Academic Leadership",
      tagline: "Strategic direction, accreditation readiness, and policy stewardship.",
      items: [
        "Strategic Master Planning",
        "Board of Governors Liaison",
        "Academic Council Chairing",
        "NAAC / NBA Readiness",
        "NEP 2020 Alignment",
        "Quality Assurance (IQAC)",
        "Faculty Recruitment & Retention",
        "Endowment & Infrastructure"
      ],
      metrics: [
        { value: "38+ yrs", label: "Academic Service" },
        { value: "A++", label: "Mock Grade Target" },
        { value: "100%", label: "Audit Compliance" }
      ],
      notes:
        "Steering multi-disciplinary engineering institutions with calm executive clarity, consensus-driven academic councils, and sustained accountability to statutory frameworks."
    },
    {
      id: "research",
      code: "PORTFOLIO // 02",
      title: "Scientific Research & Aerospace Systems",
      tagline: "Systems engineering, applied science, and translational innovation.",
      items: [
        "Propulsion & Systems Design",
        "Composite Materials",
        "Renewable Energy Grids",
        "Embedded Control Systems",
        "Applied Computational Modeling",
        "Technology Transfer Policy"
      ],
      metrics: [
        { value: "140+", label: "Mock Publications" },
        { value: "18", label: "Mock Patents Held" },
        { value: "26", label: "Ph.D. Scholars Guided" }
      ],
      notes:
        "Bridging fundamental laboratory inquiry with national mission priorities through collaborative research programs and open scientific mentorship."
    },
    {
      id: "committees",
      code: "PORTFOLIO // 03",
      title: "National Committees & Advisory Boards",
      tagline: "Policy contribution across higher education and innovation councils.",
      items: [
        "National Science Advisory Panel",
        "University Academic Senate",
        "Engineering Accreditation Board",
        "State Innovation Council",
        "Industry-Academia Consortium",
        "Journal Editorial Boards"
      ],
      metrics: [
        { value: "12+", label: "Advisory Seats" },
        { value: "65+", label: "Institutional MoUs" },
        { value: "90+", label: "Keynote Addresses" }
      ],
      notes:
        "Contributing policy insights on curriculum modernization, deep-tech incubation ecosystems, and ethical research governance at national and regional forums."
    },
    {
      id: "mentorship",
      code: "PORTFOLIO // 04",
      title: "Youth Mentorship & Public Lectures",
      tagline: "Inspiring next-generation engineers, scientists, and educators.",
      items: [
        "Convocation Addresses",
        "First-Year Orientation Dialogues",
        "Rural Science Outreach",
        "National Science Day Symposia",
        "Ethics & Leadership Seminars",
        "Startup Founder Clinics"
      ],
      metrics: [
        { value: "24k+", label: "Graduates Mentored" },
        { value: "110+", label: "Campus Dialogues" },
        { value: "30+", label: "Outreach Camps" }
      ],
      notes:
        "Committed to accessible, encouraging dialogue with young minds—nurturing curiosity, self-reliance, and purposeful citizenship alongside engineering competence."
    }
  ],

  tenure: [
    {
      period: "2020 — PRESENT",
      role: "Director & Principal",
      institution: "National Institute of Engineering & Applied Sciences (Mock)",
      location: "Pune, Maharashtra"
    },
    {
      period: "2014 — 2020",
      role: "Dean, Research & Academic Development",
      institution: "Institute of Science & Technology Excellence (Mock)",
      location: "Bengaluru, Karnataka"
    },
    {
      period: "2006 — 2014",
      role: "Professor & Head of Aerospace Systems",
      institution: "Centre for Advanced Engineering Studies (Mock)",
      location: "Chennai, Tamil Nadu"
    },
    {
      period: "1996 — 2006",
      role: "Senior Research Scientist & Visiting Faculty",
      institution: "National Research & Propulsion Laboratory (Mock)",
      location: "Hyderabad, Telangana"
    },
    {
      period: "1988 — 1996",
      role: "Associate Professor & Systems Engineer",
      institution: "Department of Applied Mechanics & Aeronautics (Mock)",
      location: "Thiruvananthapuram, Kerala"
    }
  ],

  endorsements: [
    {
      quote:
        "Under the Director’s stewardship, our institution transformed from a traditional teaching college into a vibrant centre for applied research, ethical mentorship, and deep-tech student incubation.",
      author: "Chairperson, Board of Governors",
      role: "Institutional Governing Council (Mock)"
    },
    {
      quote:
        "Every academic council review is guided by quiet discipline, verifiable data, and unwavering concern for the holistic growth of first-generation learners and young faculty researchers.",
      author: "Dean, Academic Affairs & Quality Assurance",
      role: "Internal Quality Assurance Cell (Mock)"
    },
    {
      quote:
        "Collaborating with the Office of the Director has elevated our joint laboratories and student fellowship outcomes far beyond conventional campus-industry partnerships.",
      author: "Representative, Industry Advisory Council",
      role: "Corporate Research Consortium (Mock)"
    }
  ],

  honors: [
    { badge: "DISTINCTION", title: "Mock National Academic Medal", detail: "Higher Education Leadership" },
    { badge: "FELLOWSHIP", title: "Fellow, Science & Engineering Academy", detail: "Systems & Applied Research" },
    { badge: "MENTORSHIP", title: "Lifetime Educator Honour", detail: "Youth & Innovation Outreach" },
    { badge: "GOVERNANCE", title: "Excellence in Green Campus", detail: "Sustainable Institutional Award" }
  ]
};
