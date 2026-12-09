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

export const PERSONAL_INFO = {
  name: 'Emin Imanverdiev',
  title: 'Software Developer / Backend Developer',
  email: 'emin.imanverdievv@gmail.com',
  phone: '(+994) 515888968',
  address: 'Baku, Azerbaijan',
  bio: 'Experienced Software Developer specializing in backend engineering, .NET ecosystem, high-performance database design, microservices, and web technologies.',
}

export const WORK_EXPERIENCES: IWorkExperience[] = [
  {
    role: 'Software Developer',
    company: 'GAMMA CORPORATION',
    period: '18/03/2026 – Current',
    highlights: [
      'Implemented new modules for ERP system including user management, reporting, and data processing.',
      'Optimized complex SQL queries and database structures to improve system performance.',
      'Integrated external services and APIs for automation of business processes.',
      'Fixed production bugs, improved existing features, and participated in system refactoring.',
      'Collaborated with frontend developers and business analysts to implement new requirements.',
      'Worked with MS SQL Server, stored procedures, and transaction management in large-scale database.',
      'Participated in deployment, version control, and production support of ERP system.',
    ],
  },
  {
    role: '.NET / C# Instructor (Part-Time)',
    company: 'VISION ACADEMY',
    period: '01/07/2025 – 15/03/2026',
    highlights: [
      'Developed and delivered comprehensive training programs in .NET, C#, SQL, Entity Framework, and Web API based on real industry requirements.',
      'Created practical exercises, mini-projects, and real-life case studies to help students build strong hands-on technical skills.',
      'Reviewed student code, identified mistakes, and explained best practices such as Clean Code principles, OOP, and SOLID design patterns.',
      'Conducted group and one-on-one mentoring sessions, guiding students through career planning, project development, and interview preparation.',
      'Led students in building end-to-end graduation projects (C# Console applications, Web APIs, database design), providing real world development experience.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'SINAPSMED MMC',
    period: '25/03/2025 – 01/01/2026',
    highlights: [
      'Integrated Google Authentication for secure user access and session management.',
      'Developed a payment system with transaction flow, validation, and exception handling.',
      'Implemented SMS service integration for user verification and notifications.',
      'Deployed backend services using DigitalOcean and configured Nginx for load balancing and reverse proxy.',
      'Leveraged MediatR for clean and decoupled application logic, improving code scalability.',
      'Developed and executed unit tests to ensure software reliability and reduce defects.',
    ],
  },
  {
    role: '.NET Developer',
    company: 'MILLISOFT MMC',
    period: '15/02/2024 – 12/03/2025',
    highlights: [
      'Collaborated with frontend developers to ensure smooth API integration and data exchange.',
      'Resolved technical issues and participated in the continuous improvement of backend systems.',
      'Led the testing and validation of services, ensuring robustness and reliability in a dynamic environment.',
      'Spearheaded the implementation of innovative enhancements, boosting overall system performance.',
      'Developed and executed comprehensive unit tests, identifying and resolving issues efficiently.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'DIGITALHANDS MMC',
    period: '01/01/2022 – 20/01/2024',
    highlights: [
      'Developed and executed comprehensive unit tests, identifying and resolving issues to optimize system performance.',
      'Orchestrated the deployment of web applications, overseeing the entire process from development to release.',
      'Facilitated the translation of business requirements into actionable tasks, leading to successful updates.',
      'Managed end-to-end project lifecycle, ensuring strict adherence to timelines and quality standards.',
      'Collaborated cross-functionally with teams to address client needs and deliver high-impact web solutions.',
    ],
  },
]

export const EDUCATION: IEducation[] = [
  {
    degree: "Master's Degree of Information Technology",
    institution: 'Azerbaijan Technical University',
    period: '15/08/2025 – Current',
  },
  {
    degree: "Bachelor's Degree of Information Technology",
    institution: 'Azerbaijan State Oil and Industry University',
    period: '15/09/2021 – 31/05/2025',
  },
  {
    degree: 'Advanced Backend and Microservice Development',
    institution: 'IT Brains Academy (Technest Program - 100% Scholarship)',
    period: '26/07/2024',
  },
]

export const TECHNICAL_SKILLS = {
  backend: ['C#', 'ASP.NET Core', 'ASP.NET Core Web API', 'MVC', 'Entity Framework / EF Core', 'Dapper', 'LINQ'],
  architecture: [
    'N-tier Architecture',
    'Onion Architecture',
    'CQRS Design Pattern',
    'MediatR',
    'Repository Design Pattern',
    'OOP',
    'SOLID Principles',
    'Clean Code',
    'Design Patterns',
  ],
  databases: ['MS SQL Server (T-SQL)', 'PostgreSQL', 'Oracle'],
  devopsTools: [
    'Docker',
    'Redis',
    'Nginx',
    'DigitalOcean',
    'Git / GitHub / GitLab',
    'JWT',
    'FluentValidation',
    'AutoMapper',
    'Unit Testing',
  ],
  frontend: ['HTML', 'CSS', 'JavaScript', 'React.js (Vite)', 'jQuery', 'JSON'],
}

export const SOFT_SKILLS = ['Problem Solving', 'Communication', 'Analytical Thinking', 'Critical Thinking', 'Time Management']

export const LANGUAGES: ILanguage[] = [
  { language: 'English', level: 'B2 (Independent User)' },
  { language: 'Russian', level: 'A2 / B1 (Basic/Independent User)' },
]
