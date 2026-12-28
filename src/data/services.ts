import { CodeXml, Smartphone, Cloud, LayoutGrid, Settings2 } from '@lucide/astro'
export type Pair = [string, string]
export interface Service {
  slug: string
  title: string
  Icon: typeof CodeXml
  summary: string
  meta: string
  challenge: string
  solution: string
  capabilities: Pair[]
  tech: string[]
  faq: Pair[]
}
export const services: Service[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    Icon: CodeXml,
    summary:
      'Turn visitors into customers with fast websites, online stores and responsive web applications.',
    meta: 'Looking for a web development company in Kakinada? Explore business websites, e-commerce, portals and SEO-friendly web applications from VRK Solutions.',
    challenge: 'Make the next step easy to find',
    solution:
      'A slow page or confusing checkout can lose a buyer before you hear from them. We map what people come to do, from comparing products to booking a call, then design clear paths to those actions.',
    capabilities: [
      [
        'Corporate and business websites',
        'Organize your offering into searchable service pages with direct routes to enquiries.',
      ],
      [
        'E-commerce platforms',
        'Connect product discovery, cart, secure payment providers and order status in one shopping experience.',
      ],
      [
        'Responsive web applications',
        'Let customers complete forms, bookings and account tasks from a phone or desktop.',
      ],
      [
        'Custom web portals',
        'Give clients and staff an authenticated space to exchange files, track work and manage requests.',
      ],
      ['API integrations', 'Route enquiries into your CRM and connect stock levels to your storefront.'],
      [
        'Website modernization',
        'Rebuild outdated pages with performance checks, technical SEO, redirects and accessible navigation.',
      ],
    ],
    tech: ['Astro', 'TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL'],
    faq: [
      [
        'Can I keep my existing domain?',
        'Yes. We can plan DNS changes around your current email and hosting setup and map old page addresses to the new site.',
      ],
      [
        'How do you approach search visibility?',
        'We structure content around customer questions and check page titles, crawlability, load times and mobile usability. Search rankings also depend on competition and other external factors.',
      ],
      [
        'Will I be able to update products?',
        'If you manage a changing catalogue, we can include editing tools or integrate your existing commerce system.',
      ],
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    Icon: Smartphone,
    summary: 'Put booking, purchasing and field operations within reach on Android and iOS.',
    meta: 'Explore mobile app development in Andhra Pradesh for Android and iOS, from mobile UI design and API integration to release and maintenance.',
    challenge: 'Keep work moving away from a desk',
    solution:
      'A delivery team may need to record a handoff in a poor signal area. A customer wants to reschedule in a few taps. We design around the device, connectivity and time people actually have.',
    capabilities: [
      [
        'Android applications',
        'Design for a range of screen sizes, hardware capabilities and supported Android versions.',
      ],
      ['iOS applications', 'Use familiar iPhone navigation, privacy permissions and platform conventions.'],
      [
        'Cross-platform development',
        'Share features across platforms where practical and use native components for device-specific needs.',
      ],
      [
        'Mobile UI/UX design',
        'Prototype the key journeys and check touch targets, feedback and error recovery on real devices.',
      ],
      [
        'Business apps and APIs',
        'Connect field forms, notifications and customer accounts to your existing systems.',
      ],
      [
        'Deployment and maintenance',
        'Prepare store submissions, plan phased releases and address compatibility changes after launch.',
      ],
    ],
    tech: ['Flutter', 'Dart', 'React Native', 'Swift', 'Kotlin', 'REST APIs'],
    faq: [
      [
        'Do I need two codebases?',
        'Many apps can share most of their code. Extensive hardware integration or platform-specific interfaces may justify separate native apps.',
      ],
      [
        'Can the app work offline?',
        'We can store selected tasks on the device and synchronize them later. Together we define how to handle conflicting edits and sensitive data.',
      ],
      [
        'Can you help with app store review?',
        'We can prepare builds, listing materials and responses to review feedback. Each store controls its approval decision.',
      ],
    ],
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    Icon: Cloud,
    summary: 'Launch a subscription product with a focused MVP, then grow it as you learn from users.',
    meta: 'VRK Solutions offers SaaS development services for cloud platforms, MVPs, tenant isolation, subscription billing and product modernization.',
    challenge: 'Turn a useful idea into a repeatable service',
    solution:
      'A product that works for one customer needs clear data boundaries and repeatable onboarding before others can join. We define the smallest useful release and plan for additional accounts from the start.',
    capabilities: [
      [
        'SaaS MVP development',
        'Prioritize the one workflow that validates demand and define how you will measure adoption.',
      ],
      [
        'Multi-tenant architecture',
        'Separate customer data and configure access boundaries across shared or dedicated infrastructure.',
      ],
      ['User management', 'Support organization invitations, team roles and account recovery.'],
      [
        'Subscriptions and payments',
        'Connect payment providers to trials, billing changes and feature access.',
      ],
      ['Business dashboards', 'Expose usage and account activity so product teams can identify friction.'],
      [
        'Cloud platforms and modernization',
        'Plan scalable infrastructure, monitoring and gradual migration of older services.',
      ],
    ],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    faq: [
      [
        'What belongs in a SaaS MVP?',
        'The core customer task, essential onboarding, safeguards and a way to collect feedback. Billing can follow if your pilot does not need paid access.',
      ],
      [
        'How do you separate customer data?',
        'We select a tenancy model based on access, cost and isolation needs, then test that each role can reach only its permitted records.',
      ],
      [
        'Can we change payment providers?',
        'We can assess export options, subscription states and provider rules to plan a transition with clear customer communication.',
      ],
    ],
  },
  {
    slug: 'erp-systems',
    title: 'ERP Systems',
    Icon: LayoutGrid,
    summary:
      'Connect inventory, purchases, sales and reporting so departments can work from the same records.',
    meta: 'Explore custom ERP software development in India for inventory, purchasing, sales, customer records, approvals and reporting.',
    challenge: 'Give every department the same picture',
    solution:
      'When a sale changes stock in one spreadsheet and purchasing uses another, teams lose time reconciling numbers. We map the journey of an order and create one record that follows it across departments.',
    capabilities: [
      ['Inventory management', 'Track receipts, stock movements and reorder levels across locations.'],
      ['Sales and purchase management', 'Connect quotes, orders, supplier requests and goods received.'],
      ['Customer management', 'Keep contact details, transaction history and follow-up tasks together.'],
      [
        'Custom modules and workflow automation',
        'Use role-based access to route approvals and flag exceptions for review.',
      ],
      [
        'Finance integrations',
        'Exchange invoices, payments and reconciliation data with your accounting tools.',
      ],
      [
        'Reporting and analytics',
        'Give each team a view of pending orders, stock levels and operational trends.',
      ],
    ],
    tech: ['React', '.NET', 'PostgreSQL', 'SQL Server', 'REST APIs', 'Azure'],
    faq: [
      [
        'Can we start with inventory alone?',
        'Yes. We can map shared records first and introduce modules in stages as teams are ready.',
      ],
      [
        'Can existing spreadsheets be imported?',
        'We review sample data, match columns, flag duplicates and run a trial import for your team to verify.',
      ],
      [
        'How are approvals controlled?',
        'Roles can restrict who creates, approves and edits records. Audit history can show who made a change and when.',
      ],
    ],
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    Icon: Settings2,
    summary: 'Replace repetitive tasks and disconnected tools with software built around your workflow.',
    meta: 'Work with a custom software development company in Kakinada on business automation, enterprise applications, internal tools and legacy modernization.',
    challenge: 'Build around the way your team works',
    solution:
      'Off-the-shelf tools often leave gaps between departments. We trace a real request through your organization, look for duplicate entry and design software that handles the exceptions as well as the routine steps.',
    capabilities: [
      [
        'Business process automation',
        'Route recurring requests, send reminders and surface items that need a decision.',
      ],
      [
        'Customized management systems',
        'Organize projects, documents and resources around the roles in your business.',
      ],
      [
        'Enterprise applications and internal tools',
        'Give staff a single place to complete frequent tasks with appropriate access controls.',
      ],
      ['API integrations', 'Move data between systems with checks for missing records and failed transfers.'],
      [
        'Legacy modernization',
        'Replace older components in stages while preserving essential data and workflows.',
      ],
      [
        'Industry-specific software and reporting',
        'Model specialist rules and generate the reports that managers need for decisions.',
      ],
    ],
    tech: ['TypeScript', 'Python', '.NET', 'PostgreSQL', 'Docker', 'OpenAPI'],
    faq: [
      [
        'When is a custom tool worthwhile?',
        'Compare the cost of manual work and workarounds against the cost of building and maintaining software. A small prototype can clarify that decision.',
      ],
      [
        'Can you extend an existing system?',
        'We first review the code, documentation, integration options and access rights. That review informs whether to extend, connect or replace parts of it.',
      ],
      [
        'Who owns the finished software?',
        'Ownership, licensing, repository access and handover terms are agreed in the project contract, including any third-party dependencies.',
      ],
    ],
  },
]
