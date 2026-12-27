import { ArchitectureNode, PortfolioData } from '../types/portfolio';

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'source',
    step: '01',
    title: 'Clinic Source Systems',
    layer: 'Source',
    summary:
      'Receives structured scheduling feeds, HL7 SIU/ADT files, and token-authenticated REST payloads from connected healthcare scheduling systems.',
    patterns: [
      'Skipped redundant telehealth API calls for cancelled appointments, cutting ~1,000 calls per month.',
      'Per-adapter normalization isolates auth tokens, expiry checks, and vendor payload differences.',
      'Provider-level opt-in controls prevent unintended outbound calendar write operations.',
    ],
    l2Checklist: [
      'Verify API token validity and expiry timestamps before retrying failed pulls',
      'Confirm incoming SIU/ADT file uploads arrived in the expected bucket prefix',
      'Check cancelled or rescheduled status codes for unexpected schema drift',
    ],
    scopeTag: 'HL7 SIU/ADT · REST · Webhooks',
    connections: ['ingest'],
  },
  {
    id: 'ingest',
    step: '02',
    title: 'API Gateway & Lambda',
    layer: 'Ingest',
    summary:
      'Event-driven Node.js functions triggered by object uploads, scheduled cron jobs, and authenticated API Gateway endpoints.',
    patterns: [
      'Authenticated API routes expose patient lookup, provider availability, and open slot sync.',
      'Primary cache lookup falls back cleanly to upstream scheduling APIs when records are absent.',
      'Automated file-upload triggers enforce strict schema validation and structured error logs.',
    ],
    l2Checklist: [
      'Inspect CloudWatch logs by request ID for validation or upstream timeout errors',
      'Verify Lambda timeout, memory limits, and retry behavior during bulk pull windows',
      'Confirm payload normalization before records reach downstream persistence',
    ],
    scopeTag: 'Node.js · AWS Lambda · API Gateway',
    connections: ['store'],
  },
  {
    id: 'store',
    step: '03',
    title: 'Encrypted MySQL Store',
    layer: 'Store',
    summary:
      'Persists validated appointment state and encrypted patient records in MySQL with audit logging, SQL views, and privacy-first handling.',
    patterns: [
      'Sensitive patient fields are encrypted at rest following healthcare data-privacy practices.',
      'Deterministic state tracking keeps create, reschedule, and cancel events consistent.',
      'SQL reconciliation views power accurate usage reporting across 80+ practice locations.',
    ],
    l2Checklist: [
      'Run targeted SQL reconciliation checks comparing upstream counts against MySQL tables',
      'Check for orphaned, duplicate, or stuck status rows during incident triage',
      'Verify reporting query logic against location filters before export',
    ],
    scopeTag: 'MySQL · Encryption · Audit SQL',
    connections: ['deliver'],
  },
  {
    id: 'deliver',
    step: '04',
    title: 'Scheduling & Reporting',
    layer: 'Deliver',
    summary:
      'Delivers live booking feeds, bi-directional calendar sync, automated patient reminders, and custom operational reports.',
    patterns: [
      'End-to-end entity, action, and service feeds keep live booking open across 50 locations.',
      'Two-way calendar sync uses opt-in provider gates to prevent manual double-entry.',
      'Automated Node.js reporting scripts save ~12 hours of manual operational work weekly.',
    ],
    l2Checklist: [
      'Audit daily appointment inventory feed validation status and upload timestamps',
      'Check calendar sync errors for individual provider permission changes',
      'Validate generated operational reports before delivery',
    ],
    scopeTag: 'Live Feeds · Calendar Sync · Reports',
    connections: [],
  },
];

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Sridhar',
    roleLine: 'Backend Developer · L2 Production Support · AI-Assisted UI/UX, Front End Developer',
    heroHeadline: 'Building reliable Node.js and AWS serverless systems for healthcare scheduling.',
    heroLead:
      'Backend developer with 2+ years of experience building Node.js and AWS serverless pipelines for healthcare scheduling, from EMR integrations to production support and client reporting. I also build responsive frontends with AI-assisted UI/UX.',
    location: 'Coimbatore, India · Liminality India Private Limited',
    email: 'k.sridhar.dev@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/sridhar-kumar-436284244/',
    githubUrl: 'https://github.com/sridhar39973',
    resumeUrl: '',
    availabilityNote:
      'Always happy to connect with fellow engineers, discuss backend architecture, healthcare EMR integrations, serverless automation, or L2 production support practices.',
    aboutHeading: 'Pragmatic backend engineering shaped by real production traffic.',
    aboutParagraphs: [
      "I'm a backend developer with two years of experience building Node.js and AWS serverless systems for high-reliability scheduling and automated file processing.",
      'While processing appointment feeds, I spotted unnecessary external telehealth API calls firing for cancelled appointments and added a guard condition to skip them—cutting roughly 1,000 calls per month and lowering costs.',
      'I also store sensitive patient records encrypted at rest in relational databases, following strict healthcare data-privacy practices.',
    ],
    aiApproachNote:
      'My core craft is backend development, SQL, and production support—while I use modern AI-assisted UI/UX tools to build clean, responsive, and easy-to-scan frontend interfaces like this portfolio.',
  },
  pipelineStages: [
    {
      id: 'pipe-source',
      step: '01',
      label: 'Source',
      detail: 'EMR systems: Athena, Cerner, ModMed, UrgentIQ',
    },
    {
      id: 'pipe-ingest',
      step: '02',
      label: 'Ingest',
      detail: 'API Gateway and Lambda (Node.js)',
    },
    {
      id: 'pipe-store',
      step: '03',
      label: 'Store',
      detail: 'MySQL with validation and logging',
    },
    {
      id: 'pipe-deliver',
      step: '04',
      label: 'Deliver',
      detail: 'Google, Outlook, patient reminders',
    },
  ],
  metrics: [
    {
      id: 'm1',
      value: '50',
      label: 'Practice Locations',
      context: 'Live on Reserve with Google',
    },
    {
      id: 'm2',
      value: '80+',
      label: 'Practices Invoiced',
      context: 'From my usage reports',
    },
    {
      id: 'm3',
      value: '30+',
      label: 'Custom Client Reports',
      context: 'Delivered each month',
    },
    {
      id: 'm4',
      value: '12 hrs',
      label: 'Manual Work Saved',
      context: 'Per week by automation',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Software Developer',
      company: 'Yosicare Private Limited',
      period: 'Aug 2024 to Sep 2026',
      location: 'Coimbatore',
      summary:
        'Owned end-to-end EMR integrations, AWS serverless workflows, L2 production support, and client usage reporting across healthcare scheduling platforms.',
      highlights: [
        'Owned the end-to-end "Reserve with Google" integration (entity, action and services data feeds), enabling Book Online appointment booking from Google for 50 practice locations. The Product Head recognized it company-wide.',
        "Took over 75% of a departing Data Analyst's reporting within one week by studying undocumented query logic. Delivered provider-level product usage reports per location for 80+ practices, used directly for client invoicing. The CEO appreciated the seamless handover.",
        'Retained an at-risk client by building a custom Node.js reporting pipeline from scratch, delivering 30+ reports per month in their exact required format.',
        'As L2 support developer, fixed production issues with SQL and built Node.js automation scripts that cut about 12 hours of manual work per week.',
        'Built appointment-pulling integrations between EMR systems and internal platforms using Node.js, MySQL and PHP, keeping patient scheduling data accurate and consistent.',
      ],
      stack: ['Node.js', 'AWS Lambda', 'API Gateway', 'S3', 'MySQL', 'PHP'],
    },
    {
      id: 'exp-2',
      role: 'Software Developer Intern',
      company: 'KodNest Technologies',
      period: 'Jul 2023 to Mar 2024',
      location: 'Bengaluru',
      summary:
        'Trained and built full-stack and server-side applications covering Java Spring Boot, Node.js/Express.js, and relational database design.',
      highlights: [
        'Built and maintained full-stack Java applications with Spring Boot, HTML, CSS and JavaScript.',
        'Designed and managed MySQL databases for efficient storage and retrieval.',
        'Built server-side applications with Node.js and Express.js.',
      ],
      stack: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'MySQL', 'HTML/CSS'],
    },
  ],
  appreciations: [
    {
      id: 'app-1',
      title: 'Data and reporting continuity',
      recognizedBy: 'Recognized by the CEO',
      quote:
        'Acknowledged in a team announcement for taking over data and reporting requests after a teammate left the company, and keeping stakeholder reporting on track after a short handover.',
      context: 'Leadership Announcement',
    },
    {
      id: 'app-2',
      title: 'Reserve with Google go-live',
      recognizedBy: 'Recognized by the Product Head',
      quote:
        "Credited when the integration was approved and went live. During Google's extended review, I uploaded appointment inventory feeds every day, weekends included, for over two months to complete validation and meet Google's guidelines.",
      context: 'Company-Wide Recognition',
    },
    {
      id: 'app-3',
      title: 'Saving an at-risk client',
      recognizedBy: 'Recognized by an L1 support teammate',
      quote:
        'Credited with helping retain a client who was close to leaving, by building a complex custom report (700+ lines of script) in the exact format their system accepts. The client and partner representatives gave positive feedback.',
      context: 'Client Retention Feedback',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Automated appointment processing',
      subtitle: 'Serverless S3-to-Lambda pipeline processing Cerner SIU and ADT files',
      category: 'Serverless Pipelines',
      year: '2025',
      problem:
        'Incoming Cerner SIU and ADT scheduling files required reliable parsing, validation, and timely ingestion into downstream patient reminder workflows without manual intervention.',
      solution:
        'A serverless pipeline that processes SIU and ADT files uploaded to S3. A Lambda function ingests and validates Cerner patient and appointment data, saves it to MySQL and triggers downstream patient reminder workflows, with error handling and monitoring.',
      architectureSteps: [
        'SIU / ADT Upload to S3',
        'Lambda Ingestion Trigger',
        'Patient & Slot Validation',
        'MySQL Persistence',
        'Reminder Workflows',
      ],
      decisions: [
        'Triggered processing directly from S3 upload events to keep compute usage tied strictly to file arrivals.',
        'Added strict validation before MySQL writes so malformed rows do not corrupt downstream reminder queues.',
        'Wired structured error handling and monitoring to surface exceptions quickly for L2 triage.',
      ],
      outcome:
        'Automated end-to-end Cerner appointment file ingestion with reliable downstream reminder triggers and full visibility.',
      stack: ['Node.js', 'AWS Lambda', 'Amazon S3', 'MySQL'],
    },
    {
      id: 'proj-2',
      title: 'AI phone scheduling and EMR integration',
      subtitle: 'Authenticated API Gateway bridge syncing Yosi, EMR, and AI phone scheduling',
      category: 'EMR Integrations',
      year: '2025',
      problem:
        'The First Outcomes AI phone scheduling system needed live patient lookup, open provider slots, and consistent booking updates across both Yosi and the connected EMR.',
      solution:
        'Connected the First Outcomes AI phone scheduling system to the EMR through authenticated API Gateway endpoints. Patient lookup tries Yosi first and falls back to the EMR. The endpoints also expose provider availability and open slots, and keep create, reschedule and cancel events in sync across all three systems.',
      architectureSteps: [
        'AI Phone Request',
        'Authenticated API Gateway',
        'Yosi-First Lookup (EMR Fallback)',
        'Availability & Slot Check',
        'Three-Way Event Sync',
      ],
      decisions: [
        'Implemented Yosi-first lookup with automatic EMR fallback to minimize external calls while preserving match accuracy.',
        'Secured every endpoint behind authenticated API Gateway routes.',
        'Kept create, reschedule, and cancel events synchronized across AI scheduling, Yosi, and the EMR.',
      ],
      outcome:
        'Enabled reliable automated phone booking with real-time slot visibility and consistent state across all three systems.',
      stack: ['Node.js', 'AWS API Gateway', 'AWS Lambda', 'MySQL', 'REST APIs'],
    },
    {
      id: 'proj-3',
      title: 'UrgentIQ bulk appointment pulling',
      subtitle: 'Token-managed Lambda workflow fetching and encrypting patient appointments',
      category: 'Serverless Pipelines',
      year: '2025',
      problem:
        'Bulk appointment pulling from UrgentIQ EMR APIs required careful access-token lifecycle checks and privacy-compliant storage of patient records.',
      solution:
        'Fetches bulk appointment data from the UrgentIQ EMR APIs with token-based access, checks token expiry and stores encrypted patient data in MySQL. It runs as a Lambda workflow with CloudWatch logging and monitoring.',
      architectureSteps: [
        'Scheduled Lambda Run',
        'Token Expiry Check',
        'UrgentIQ Bulk API Fetch',
        'Patient Data Encryption',
        'MySQL & CloudWatch Logs',
      ],
      decisions: [
        'Checked token expiry ahead of each bulk request batch to avoid mid-run authentication failures.',
        'Stored patient fields encrypted in MySQL in alignment with healthcare data-privacy practices.',
        'Added CloudWatch logging and monitoring to track batch health and spot API errors immediately.',
      ],
      outcome:
        'Consistent, privacy-safe bulk appointment ingestion from UrgentIQ with clear CloudWatch observability.',
      stack: ['Node.js', 'MySQL', 'AWS Lambda', 'AWS CloudWatch'],
    },
    {
      id: 'proj-4',
      title: 'ModMed and Outlook calendar sync',
      subtitle: 'Two-way EMR and Microsoft Graph API calendar synchronization',
      category: 'Calendar & Sync',
      year: '2024',
      problem:
        'Providers using both ModMed EMR and Microsoft Outlook faced double-entry and missed updates whenever appointments were created, changed, or cancelled.',
      solution:
        'Syncs ModMed EMR appointments with Microsoft Outlook calendars through the Microsoft Graph API. Create, update and cancel events flow both ways, and provider-level opt-in controls keep syncing accurate and cut manual calendar work.',
      architectureSteps: [
        'ModMed Event Change',
        'Provider Opt-In Gate',
        'Lambda / PHP Sync Layer',
        'Microsoft Graph API',
        'Bi-Directional Outlook Update',
      ],
      decisions: [
        'Added provider-level opt-in controls so syncing activates cleanly only for participating calendars.',
        'Handled create, update, and cancel events symmetrically to keep both calendars aligned.',
      ],
      outcome:
        'Eliminated manual calendar mirroring across ModMed and Outlook while keeping schedules accurate for opted-in providers.',
      stack: ['Node.js', 'AWS Lambda', 'PHP', 'Microsoft Graph API'],
    },
  ],
  skills: [
    {
      id: 'sk-languages',
      title: 'Languages',
      items: ['JavaScript', 'PHP', 'SQL', 'HTML', 'CSS'],
    },
    {
      id: 'sk-backend',
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'sk-cloud',
      title: 'Cloud',
      items: ['AWS Lambda', 'S3', 'API Gateway', 'CloudWatch'],
    },
    {
      id: 'sk-databases',
      title: 'Databases',
      items: ['MySQL', 'PostgreSQL'],
    },
    {
      id: 'sk-tools',
      title: 'Tools',
      items: ['Postman', 'GitHub', 'Bitbucket', 'DBeaver', 'Excel'],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Master of Computer Applications',
      institution: 'KGISL Institute of Information Management Coimbatore',
      period: '2021 to 2023',
    },
    {
      id: 'edu-2',
      degree: 'Bachelor of Computer Applications',
      institution: 'Sri Krishna Arts and Science College, Coimbatore',
      period: '2018 to 2021',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'Java Full-Stack Development',
      issuer: 'Certification',
      url: 'https://drive.google.com/file/d/1oV3Dt7krasnMH0FwTpCHMtUAPAj5fuA1/view',
    },
    {
      id: 'cert-2',
      title: 'Responsive Web Design',
      issuer: 'Certification',
      url: 'https://drive.google.com/file/d/1uka7NUobUnLh-ZBh7VLnaupAikt0Dvez/view',
    },
  ],
};
