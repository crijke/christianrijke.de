export interface Role {
  start: number;
  end?: number;
  organisation: string;
  title: string;
  summary: string;
}

/** Roles, newest first. */
export const roles: Role[] = [
  {
    start: 2026,
    organisation: 'Netzwerk Solidarische Landwirtschaft',
    title: 'Full-Stack Engineer',
    summary:
      'Modernised the Ernte Teilen platform: the Node.js backend moved to TypeScript and Kysely, and the frontend was relaunched in SvelteKit with its own component library and a new map.',
  },
  {
    start: 2023,
    end: 2026,
    organisation: 'Haufe · Lexware Office',
    title: 'Senior Frontend Platform Engineer',
    summary:
      'Designed and drove the move from separate SPAs to micro-frontends with a shared app shell, served from AWS. Also the design system, accessibility, frontend standards and AI-assisted coding for the feature teams.',
  },
  {
    start: 2023,
    organisation: 'Netzwerk Solidarische Landwirtschaft',
    title: 'Full-Stack Engineer',
    summary:
      'An API that feeds farm data from Ernte Teilen into the Netzwerk’s website, so members maintain their own records, plus email campaigns and content moderation tools.',
  },
  {
    start: 2021,
    end: 2022,
    organisation: 'Scout24',
    title: 'Full-Stack Engineer',
    summary:
      'Part of the team that introduced Okta company-wide, including the AWS Lambda migration of over a million user accounts. Also API usage reporting, a self-service portal and an account migration app for B2B customers.',
  },
  {
    start: 2020,
    end: 2021,
    organisation: 'IBM iX Berlin',
    title: 'Frontend Architect & Engineer',
    summary:
      'Frontend architecture and the API contract with the backend team for EDEKA’s assortment planning application; relaunch of the Basler Versicherungen corporate websites.',
  },
  {
    start: 2019,
    end: 2020,
    organisation: 'Datenguide',
    title: 'Full-Stack Engineer',
    summary:
      'GraphQL and REST APIs in Node.js for official statistics, a React query UI and the project website.',
  },
  {
    start: 2019,
    organisation: 'XING Marketing Solutions',
    title: 'Frontend Engineer',
    summary:
      'Unified employer profile pages with company news and native ads, including ad preview components.',
  },
  {
    start: 2018,
    end: 2019,
    organisation: 'Sparwelt (RTL Group)',
    title: 'Frontend Engineer',
    summary:
      'Company-wide design system in Vue.js and the first e-commerce products relaunched on it.',
  },
  {
    start: 2017,
    end: 2018,
    organisation: 'IBM Hamburg',
    title: 'Frontend Engineer',
    summary:
      'React platform and design system for a major German airline, integrated into Adobe Experience Manager.',
  },
  {
    start: 2017,
    organisation: 'Lautsprecher Teufel',
    title: 'Full-Stack Engineer',
    summary:
      'Test automation DSL for QA on top of the device APIs, and REST APIs for low-level hardware features.',
  },
  {
    start: 2016,
    end: 2017,
    organisation: 'Springer Nature',
    title: 'Full-Stack Engineer',
    summary:
      'Migrated a monolithic J2EE shop and publishing platform to containerised services, with UI tests, performance testing and monitoring.',
  },
  {
    start: 2014,
    end: 2016,
    organisation: 'Lautsprecher Teufel',
    title: 'Full-Stack Engineer',
    summary:
      'Service architecture for the Raumfeld Wi-Fi speakers: update and media servers, analytics, internal dashboards and a desktop streaming app.',
  },
  {
    start: 2012,
    end: 2013,
    organisation: 'Finn GmbH · OpenProject',
    title: 'Full-Stack Engineer',
    summary:
      'Plugin architecture on Ruby on Rails, an AngularJS frontend prototype and performance analysis for the open-source project management suite.',
  },
  {
    start: 2009,
    end: 2012,
    organisation: 'SIX Group',
    title: 'Application Engineer',
    summary:
      'SEPA payment processing and batch performance for a European card acquiring platform; CI, releases and deployment automation.',
  },
  {
    start: 2008,
    end: 2009,
    organisation: 'NICTA',
    title: 'Software Engineer',
    summary:
      'Eclipse-based IDE for the Goanna static analysis and verification tool, built remotely for the research team in Sydney.',
  },
  {
    start: 2006,
    end: 2008,
    organisation: 'BSI',
    title: 'Software Engineer',
    summary:
      'Point-of-sale and CRM clients for Swiss Federal Railways, PostFinance and Swiss Life.',
  },
];

export function formatPeriod({ start, end }: Pick<Role, 'start' | 'end'>): string {
  return end && end !== start ? `${start}–${end}` : String(start);
}
