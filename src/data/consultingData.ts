import heroStrategicAdvisory from '../assets/images/hero_strategic_advisory_1796550016588.jpg';
import heroMissionPlanning from '../assets/images/hero_mission_planning_1796550018493.jpg';
import heroDigitalCompliance from '../assets/images/hero_digital_compliance_1796550017556.jpg';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  summary: string;
  primaryPractice: string;
  visualTitle: string;
  visualSubtitle: string;
  deliverables: string[];
  backgroundImage: string;
  backgroundAlt: string;
}

export interface ServicePractice {
  id: 'military-training' | 'section-508' | 'professional-seminars';
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  outcomesMetric: string;
  outcomesContext: string;
  capabilities: string[];
  audienceFit: string;
}

export interface TargetAudienceItem {
  code: string;
  name: string;
  scope: string;
}

export interface CoreValueItem {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'Sesson Strategic Solutions LLC',
  shortName: 'Sesson Strategic Solutions',
  tagline: 'Mission-Focused. Results-Driven.',
  logoPath: './assets/aistudio/Sesson_Strategic_Solutions_Logo_f31f41a0.png',
  email: 'contact@sessonstrategicsolutions.com',
  phone: '(800) 555-0194',
  phoneHref: 'tel:+18005550194',
  headquarters: 'United States · Serving Federal & Commercial Clients Nationwide',
  status: 'Veteran-Owned Small Business (VOSB)',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'overview',
    indexLabel: '01',
    tabLabel: '01. Strategic Overview',
    kicker: 'Veteran-Owned Small Business · Federal & Commercial Advisory',
    headline: 'Mission-Ready Training and Compliance Solutions',
    summary:
      'Sesson Strategic Solutions LLC equips federal agencies, defense commands, prime contractors, and commercial enterprises with disciplined military training, Section 508 accessibility compliance, and executive leadership seminars.',
    primaryPractice: 'General Consultation',
    visualTitle: 'Integrated Readiness Framework',
    visualSubtitle: 'Operational Training · Digital Accessibility · Executive Leadership',
    deliverables: [
      'Mission planning & staff exercise architecture',
      'Section 508 audits & document remediation',
      'Workforce readiness & leadership seminars',
    ],
    backgroundImage: heroStrategicAdvisory,
    backgroundAlt: 'Modern Washington DC federal consulting headquarters atrium at dusk',
  },
  {
    id: 'defense-training',
    indexLabel: '02',
    tabLabel: '02. Military Training',
    kicker: 'Defense & Government Readiness · Operational Excellence',
    headline: 'Precision Staff Training and Mission Planning',
    summary:
      'We partner with military units, DoD organizations, and prime contractors to design realistic exercises, strengthen staff coordination, and build enduring leadership capability under high-stakes conditions.',
    primaryPractice: 'Military Training & Readiness',
    visualTitle: 'Command & Staff Readiness Cycle',
    visualSubtitle: 'Doctrinal Alignment · Exercise Execution · After-Action Mastery',
    deliverables: [
      'Joint & unit-level mission planning support',
      'Scenario-based exercise development & facilitation',
      'NCO, officer, and civilian leadership development',
    ],
    backgroundImage: heroMissionPlanning,
    backgroundAlt: 'Executive strategy and mission planning conference room overlooking city twilight skyline',
  },
  {
    id: 'section-508',
    indexLabel: '03',
    tabLabel: '03. Section 508 Compliance',
    kicker: 'Federal Digital Accessibility · WCAG 2.1 AA Alignment',
    headline: 'Auditable Section 508 Compliance and Remediation',
    summary:
      'Ensure federal portals, enterprise applications, and mission-critical publications meet statutory accessibility standards through thorough technical reviews, document remediation, and staff compliance training.',
    primaryPractice: 'Section 508 Compliance',
    visualTitle: 'Enterprise Accessibility Assurance',
    visualSubtitle: 'Document Remediation · Web Audits · Compliance Governance',
    deliverables: [
      'PDF, Word, PowerPoint & fillable form remediation',
      'Website & web application Section 508 evaluations',
      'Role-based accessibility consulting & team training',
    ],
    backgroundImage: heroDigitalCompliance,
    backgroundAlt: 'Contemporary federal technology and digital accessibility consulting studio',
  },
];

export const READINESS_STRIP = [
  {
    label: 'Veteran-Owned',
    metric: 'VOSB',
    detail: 'Leadership grounded in operational defense and federal execution standards',
  },
  {
    label: 'Accessibility Standard',
    metric: 'WCAG 2.1 AA',
    detail: 'Comprehensive Section 508 remediation, reviews, and staff enablement',
  },
  {
    label: 'Training Spectrum',
    metric: '3 Practices',
    detail: 'Military training, Section 508 compliance, and executive seminars',
  },
  {
    label: 'Inquiry Response',
    metric: '< 24 Hours',
    detail: 'Direct principal-level consultation for contracting officers and leaders',
  },
];

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    id: 'military-training',
    number: '01',
    title: 'Military Training & Readiness',
    shortTitle: 'Military Training',
    tagline: 'Operational preparedness, doctrinal planning, and unit leadership.',
    description:
      'Structured training programs engineered for military units, Department of Defense commands, and defense prime contractors requiring measurable improvements in staff synchronization and mission execution.',
    outcomesMetric: 'Multi-Echelon',
    outcomesContext: 'Staff, unit, and command-level exercise & readiness curricula',
    capabilities: [
      'Leadership Development',
      'Mission Planning',
      'Readiness Training',
      'Staff Training',
      'Exercise Development',
      'Workforce Development',
    ],
    audienceFit: 'Military Units · DoD Organizations · Defense Prime Contractors',
  },
  {
    id: 'section-508',
    number: '02',
    title: 'Section 508 Compliance & Accessibility',
    shortTitle: 'Section 508 Compliance',
    tagline: 'Statutory digital compliance across documents, platforms, and teams.',
    description:
      'End-to-end Section 508 consulting that eliminates accessibility barriers across public-facing websites, internal federal applications, and complex regulatory documentation before contract or audit deadlines.',
    outcomesMetric: '100% Conformance',
    outcomesContext: 'Aligned with Revised Section 508 and WCAG 2.1 Level AA criteria',
    capabilities: [
      'Document Remediation',
      'Compliance Training',
      'Website Accessibility Reviews',
      'Accessibility Consulting',
    ],
    audienceFit: 'Federal Agencies · State & Local Governments · Prime Contractors',
  },
  {
    id: 'professional-seminars',
    number: '03',
    title: 'Professional Seminars & Workforce Development',
    shortTitle: 'Professional Seminars',
    tagline: 'High-impact workshops for cohesive teams and decisive leaders.',
    description:
      'Tailored executive seminars and workforce readiness workshops that sharpen communication, strengthen cross-functional alignment, and translate leadership principles into measurable organizational performance.',
    outcomesMetric: 'Custom Curricula',
    outcomesContext: 'In-person or virtual workshops built for agency and enterprise cohorts',
    capabilities: [
      'Leadership Development',
      'Team Building',
      'Communication',
      'Workforce Readiness',
      'Organizational Effectiveness',
    ],
    audienceFit: 'Government Agencies · Educational Institutions · Commercial Enterprises',
  },
];

export const TARGET_AUDIENCES: TargetAudienceItem[] = [
  {
    code: '01',
    name: 'Federal Government Agencies',
    scope: 'Section 508 conformance, workforce modernization, and leadership seminars.',
  },
  {
    code: '02',
    name: 'Department of Defense Organizations',
    scope: 'Staff readiness training, operational planning support, and exercise design.',
  },
  {
    code: '03',
    name: 'Military Units & Commands',
    scope: 'Mission-focused leadership development and tailored unit training events.',
  },
  {
    code: '04',
    name: 'Prime Contractors',
    scope: 'Subcontracting teaming, 508 deliverable remediation, and workforce readiness.',
  },
  {
    code: '05',
    name: 'State & Local Government Agencies',
    scope: 'ADA/508 digital accessibility reviews and public-sector management training.',
  },
  {
    code: '06',
    name: 'Educational Institutions',
    scope: 'Accessible instructional materials, leadership workshops, and faculty training.',
  },
  {
    code: '07',
    name: 'Commercial Organizations',
    scope: 'Executive communication, team building, and organizational effectiveness.',
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    number: '01',
    title: 'Trust',
    description: 'Transparent advisory relationships built on accountability and clear deliverables.',
  },
  {
    number: '02',
    title: 'Leadership',
    description: 'Veteran-led guidance forged in complex, mission-critical environments.',
  },
  {
    number: '03',
    title: 'Readiness',
    description: 'Practical training and compliance frameworks built for real-world execution.',
  },
  {
    number: '04',
    title: 'Professionalism',
    description: 'Disciplined standards matching the expectations of federal contracting officers.',
  },
  {
    number: '05',
    title: 'Results',
    description: 'Measurable improvements in team capability, compliance posture, and performance.',
  },
];

export const CAPABILITY_PROFILE = {
  naicsCodes: [
    { code: '541611', title: 'Administrative Management and General Management Consulting Services' },
    { code: '611430', title: 'Professional and Management Development Training' },
    { code: '541519', title: 'Other Computer Related Services (Section 508 Accessibility & Remediation)' },
    { code: '611699', title: 'All Other Miscellaneous Schools and Instruction' },
  ],
  differentiators: [
    'Veteran-Owned Small Business combining operational military rigor with corporate consulting clarity.',
    'Single-partner capability spanning staff readiness training, Section 508 compliance, and executive seminars.',
    'Structured, audit-ready documentation and measurable learning outcomes tailored to agency and contract requirements.',
    'Agile mobilization for prime contractor teaming agreements, direct awards, and commercial engagements.',
  ],
};
