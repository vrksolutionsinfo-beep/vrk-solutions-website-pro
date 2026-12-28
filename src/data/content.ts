import {
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  BuildingComplex,
  Truck,
  Factory,
  ConciergeBell,
  BriefcaseBusiness,
  Rocket,
  Target,
  Blocks,
  Scaling,
  CodeXml,
  ShieldCheck,
  MessagesSquare,
  ScanFace,
  LifeBuoy,
} from '@lucide/astro'
import type { Pair } from './services'
export const sectors = [
  [
    HeartPulse,
    'Healthcare',
    'Coordinate patient bookings, appointment reminders and staff schedules with role-specific access.',
    'mobile-app-development',
  ],
  [
    GraduationCap,
    'Education',
    'Manage admissions, class schedules and progress reports through a student portal.',
    'web-development',
  ],
  [
    ShoppingBag,
    'Retail & e-commerce',
    'Keep product availability, online orders and in-store inventory in sync.',
    'erp-systems',
  ],
  [
    BuildingComplex,
    'Real estate',
    'Organize listings, viewing requests and agent follow-ups in one sales pipeline.',
    'web-development',
  ],
  [
    Truck,
    'Logistics',
    'Assign deliveries and collect proof of delivery from drivers on the road.',
    'mobile-app-development',
  ],
  [
    Factory,
    'Manufacturing',
    'Connect material requirements, purchase approvals and production planning.',
    'erp-systems',
  ],
  [
    ConciergeBell,
    'Hospitality',
    'Coordinate reservations, room readiness and service requests between teams.',
    'custom-software-development',
  ],
  [
    BriefcaseBusiness,
    'Professional services',
    'Give clients a secure place to share documents and review progress.',
    'custom-software-development',
  ],
  [
    Rocket,
    'Startups & emerging businesses',
    'Test a product with early users and build a path to paid subscriptions.',
    'saas-development',
  ],
] as const
export const reasons = [
  [Target, 'Business-first approach', 'We agree on the outcome before choosing the tools.'],
  [Blocks, 'Customized solutions', 'Your workflows shape the product, down to the exceptions.'],
  [Scaling, 'Scalable architecture', 'We plan for growth in traffic, data and team size.'],
  [CodeXml, 'Modern technologies', 'We consider maintenance, cost and ecosystem support.'],
  [ShieldCheck, 'Security-conscious development', 'We review access, data handling and dependencies.'],
  [MessagesSquare, 'Transparent communication', 'You see working features and discuss trade-offs early.'],
  [ScanFace, 'User-centric design', 'We test key tasks against real user needs.'],
  [LifeBuoy, 'Long-term support', 'We can plan fixes, upgrades and releases beyond launch.'],
] as const
export const steps: Pair[] = [
  [
    'Discovery and consultation',
    'Tell us who will use the software and what slows them down today. We agree on the outcome and identify constraints such as budget or a launch date.',
  ],
  [
    'Requirements analysis',
    'We translate the goal into user tasks, integrations and acceptance criteria. Together we prioritize the first release and review scope and cost.',
  ],
  [
    'UI/UX design',
    'We map key journeys and create a clickable prototype. Your team can try the flow and flag missing steps before development starts.',
  ],
  [
    'Development',
    'We build in reviewable increments, connect the necessary services and demonstrate working features so feedback can guide the next iteration.',
  ],
  [
    'Testing and quality assurance',
    'We check user journeys, permissions, accessibility and performance across target devices. Your team reviews the release against agreed requirements.',
  ],
  [
    'Deployment',
    'We prepare the hosting or app store release, verify backups and plan rollback steps. After launch we check the critical paths in production.',
  ],
  [
    'Maintenance and continuous improvement',
    'With a support plan in place, we monitor issues, update dependencies and prioritize improvements using feedback from your team and users.',
  ],
]
export const technology = [
  ['Frontend', 'Fast public pages and responsive interfaces', 'Astro', 'TypeScript', 'React', 'Next.js'],
  ['Backend', 'Business logic and background processing', 'Node.js', 'Python', '.NET'],
  ['Mobile development', 'Native and cross-platform apps', 'Flutter', 'React Native', 'Swift', 'Kotlin'],
  ['Databases', 'Structured records and caching', 'PostgreSQL', 'MySQL', 'Redis', 'SQL Server'],
  ['Cloud and infrastructure', 'Hosting and portable environments', 'AWS', 'Azure', 'Docker'],
  ['APIs and integrations', 'Connections between services', 'REST', 'OpenAPI', 'GraphQL', 'Webhooks'],
  [
    'Security and deployment',
    'Access, quality checks and releases',
    'OAuth 2.0',
    'TLS',
    'GitHub Actions',
    'Playwright',
  ],
]
export const audience = [
  [
    'Startups',
    'Launch a product people can try',
    'Choose one customer problem, prototype the core journey and test a first release before expanding the feature set.',
    2,
  ],
  [
    'Small businesses',
    'Bring daily tasks together',
    'Replace duplicate entries and scattered messages with connected records, reminders and approvals.',
    3,
  ],
  [
    'Enterprises',
    'Simplify work across departments',
    'Connect existing applications and give each team a clear view of requests, handoffs and exceptions.',
    4,
  ],
  [
    'Cloud platforms',
    'Plan for more customers',
    'Separate tenant data, automate onboarding and monitor resource use as demand changes.',
    2,
  ],
] as const
export const questions: Pair[] = [
  [
    'What services does VRK Solutions offer?',
    'We develop websites, mobile apps, subscription-based SaaS platforms, ERP systems and custom software. We can also connect and modernize existing systems.',
  ],
  [
    'Can you develop customized business software?',
    'Yes. We map your current process, identify what should change and design a solution around your team’s roles, records and reporting needs.',
  ],
  [
    'Do you develop Android and iOS applications?',
    'Yes. We can develop native or cross-platform apps. Device features, performance needs and budget guide that choice.',
  ],
  [
    'Can you work with startups and small businesses?',
    'Yes. We can start with a prototype, a minimum viable product or one high-priority workflow and plan later releases around feedback.',
  ],
  [
    'How is project pricing determined?',
    'Scope, design complexity, integrations, data migration and timelines all affect cost. We review these with you before preparing a proposal. The project planner creates a brief and does not calculate a quote.',
  ],
  [
    'Can you upgrade an existing website or application?',
    'Yes. We review the current code and hosting, identify risks and discuss targeted upgrades or a phased rebuild.',
  ],
  [
    'Do you provide deployment and maintenance services?',
    'Yes. Deployment, monitoring, updates and ongoing support can be included in the scope. We agree on coverage and responsibilities with you.',
  ],
  [
    'How can I discuss my project requirements?',
    'Use the project planner to prepare a WhatsApp message, or contact us directly by phone or email. A brief description of your goal and timeline is enough to start.',
  ],
]
