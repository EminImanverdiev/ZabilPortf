export interface IWorkExperience {
  role: string
  company: string
  period: string
  highlights: string[]
}

export interface IEducation {
  degree: string
  institution: string
  period: string
  details?: string
}

export interface ILanguage {
  language: string
  level: string
}

export interface ISkillGroup {
  category: string
  items: string[]
}

export const PERSONAL_INFO = {
  name: 'Zabil Haciyev',
  firstName: 'Zabil',
  title: 'Senior .NET Developer',
  subtitle: 'Technical Lead & Backend Architect',
  email: 'zabilhajiyev@gmail.com',
  phone: '+(994) 50 870 09 08',
  address: 'Baku, Azerbaijan',
  bio: 'Backend-focused .NET Developer with 7+ years of hands-on experience in system architecture, microservices, and multi-tenant ERP platforms, including high-load systems and messaging-driven integrations (Kafka, RabbitMQ). Skilled in ASP.NET, C#, and CI/CD-driven delivery pipelines, with additional experience mentoring developers and leading cross-functional teams.',
}

export const WORK_EXPERIENCES: IWorkExperience[] = [
  {
    role: 'Technical Lead',
    company: 'Kontakt Home',
    period: 'Oct 2025 – Present',
    highlights: [
      'Oversaw technical direction across three concurrent teams — e-commerce site redesign, mobile app development, and AI chatbot — conducting code reviews, providing architecture guidance, and resolving cross-team integration challenges.',
      'Integrated the AI chatbot with the e-commerce site, CRM, and ERP systems, enabling it to autonomously resolve ~70% of customer support inquiries and significantly reducing support team workload.',
      'Contributed to an e-commerce site redesign that improved site performance by ~30%.',
      'Authored and maintained technical and business documentation — BRD, FRD, BPMN, SaaS specifications, and API integration guides — in Confluence to align teams and stakeholders.',
      'Managed sprint planning and task tracking in Jira, optimized Bitbucket CI/CD pipelines, and led retrospectives to continuously improve delivery process.',
      'Monitored system health and logs across Grafana, Kibana, Elasticsearch, and Kubernetes (via k9s), diagnosing issues across multiple products and containers.',
    ],
  },
  {
    role: 'Lead .NET Engineer',
    company: 'Encode Erp LLC',
    period: 'Sep 2023 – Oct 2025',
    highlights: [
      'Re-architected ENCODE ERP — a multi-tenant enterprise platform with high-availability infrastructure — from a monolithic to a microservices-based system: replacing raw ADO.NET queries with Entity Framework and Dapper, removing unnecessary functionality, and splitting the database across multiple servers — improving overall application performance by ~40%.',
      "Designed and implemented BI dashboards providing real-time business metrics, reducing the company owner's manual module-by-module review time by ~60%.",
      'Built a low-code report and business-logic constructor — including a payroll calculation module — enabling client companies to configure business rules independently, eliminating the need for developer involvement in per-client customizations.',
      'Established CI/CD pipelines and Git workflows, and directed full-stack teams across desktop and web platforms, providing mentorship and enforcing testing protocols to ensure system integrity.',
    ],
  },
  {
    role: '.NET Developer',
    company: 'Gamma Corporation',
    period: 'Feb 2021 – Sep 2023',
    highlights: [
      'Enhanced the WinForms procurement system (PRQ) by integrating real-time currency API feeds and automated Office export pipelines, reducing manual data entry time for managers by ~40%.',
      'Designed and implemented automated modules for budget tracking and multi-level approval workflows, accelerating the vendor approval process from several days to under 24 hours.',
      'Built integration interfaces and optimized SQL Server stored procedures and background jobs to synchronize stock quantities and pricing in real time from a third-party ERP system, decreasing data processing time by ~50% and ensuring real-time stock accuracy.',
      'Identified and resolved application bottlenecks by implementing efficient data caching strategies, cutting custom report generation time from minutes to seconds.',
      'Implemented a real-time notification system using SignalR to alert users of new events and document status changes, with automatic email fallback for unread notifications — allowing users to track documents through every status update without manual application checks.',
    ],
  },
  {
    role: '.NET Developer',
    company: 'All In One Solutions',
    period: 'Mar 2019 – Jan 2021',
    highlights: [
      'Led the full SDLC in an Agile environment for a cross-functional team of 4 developers, managing sprint planning and successfully delivering 20+ production releases of .NET Core automation services.',
      'Architected and launched Toothbook.ca, a multi-tenant dental booking platform, scaling the infrastructure to support 50+ clinics and seamlessly process over 10,000 patient appointments monthly.',
      'Reduced technical debt by decoupling legacy monolithic components into modular RESTful APIs and eliminating duplicate business logic, which decreased new feature time-to-market by 25% and improved system maintainability.',
      'Implemented secure user authentication and Role-Based Access Control (RBAC) using JWT to ensure the strict privacy of sensitive medical and patient data.',
    ],
  },
]

export const EDUCATION: IEducation[] = [
  {
    degree: 'Master of Science – Software for Computer Systems and Networks',
    institution: 'Azerbaijan Technical University',
    period: '09/2022 – 06/2024',
  },
  {
    degree: 'Bachelor of Science – Computer Science',
    institution: 'Azerbaijan State Oil and Industry University',
    period: '09/2018 – 06/2022',
  },
  {
    degree: 'Full-Stack Development',
    institution: 'STEP IT Academy',
    period: '09/2019 – 04/2022',
  },
]

export const TECHNICAL_SKILLS: ISkillGroup[] = [
  {
    category: 'Backend Development',
    items: ['.NET Core (MVC, Web API, Razor .NET 6/7/8/9)', 'ASP.NET', 'C#', 'C', 'C++', 'Python', 'PHP'],
  },
  {
    category: 'Desktop Development',
    items: ['WPF', 'WinForms'],
  },
  {
    category: 'DBMS / RDBMS & ORM',
    items: ['MS SQL', 'MongoDB', 'MySQL', 'Entity Framework', 'Dapper', 'ADO.NET'],
  },
  {
    category: 'Messaging, Caching & Real-Time',
    items: ['RabbitMQ', 'Apache Kafka', 'Redis', 'Varnish', 'SignalR'],
  },
  {
    category: 'Frontend Development',
    items: ['HTML/CSS', 'SASS/SCSS', 'Bootstrap', 'JavaScript', 'Ajax', 'React'],
  },
  {
    category: 'Concepts & Architecture',
    items: [
      'OOP',
      'S.O.L.I.D. Principles',
      'RESTful API',
      'Design Patterns',
      'Monolith & Microservices',
      'MVC / MVP / MVVM',
      'Network & System Programming',
      'Agile / Scrum',
      'Automation & Bots',
      'Server & Cloud',
    ],
  },
  {
    category: 'Monitoring, Security & Analysis',
    items: ['Grafana', 'Kibana', 'Elasticsearch', 'JWT Authentication', 'RBAC', 'BRD / FRD / BPMN', 'SaaS Specs'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'CI/CD Pipelines', 'Docker', 'Kubernetes (k9s)', 'Jira', 'Confluence', 'Azure', 'Swagger', 'Postman', 'Plesk'],
  },
]

export const LANGUAGES: ILanguage[] = [
  { language: 'English', level: 'Full Professional Proficiency' },
  { language: 'Russian', level: 'Native or Bilingual Proficiency' },
  { language: 'Azerbaijani', level: 'Native or Bilingual Proficiency' },
]
