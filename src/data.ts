// Everything you are likely to edit lives in this file.

export const me = {
  name: 'Sarthak Gupta',
  email: 'gsarthak417@gmail.com',
  // Add your number with country code and no plus sign (e.g. '919876543210')
  // to show a WhatsApp button in the contact section. Empty means no button.
  whatsapp: '',
  linkedin: 'https://www.linkedin.com/in/sarthak-gupta-4b5b1921b/',
  github: 'https://github.com/sarthak-gupta096',
}

export type KindId = 'interiors' | 'dental' | 'restaurant'

/** The sample sites shown in the plan-to-finished slider. */
export interface Kind {
  id: KindId
  label: string
  sampleName: string
  links: string[]
  headline: string
  text: string
  cta: string
  points: [string, string][]
  accent: string
  tint: string
}

export const kinds: Kind[] = [
  { id: 'interiors', label: 'Interior studio', sampleName: 'Northlight Interiors', links: ['Projects', 'Services', 'Contact'], headline: 'Homes planned around the light', text: 'Full-service interiors, from floor plan to final lamp.', cta: 'Book a visit', points: [['Homes', 'Flats and villas'], ['Offices', 'Studios and clinics'], ['Furniture', 'Made to measure']], accent: '#8a3d22', tint: '#f6ebe1' },
  { id: 'dental', label: 'Dental clinic', sampleName: 'Cedar Dental', links: ['Treatments', 'Team', 'Contact'], headline: 'Dentistry that runs on time', text: 'Book online, get a reminder, be seen when we said.', cta: 'Book a check-up', points: [['Check-ups', 'Every six months'], ['Braces', 'Teens and adults'], ['Emergencies', 'Same-day slots']], accent: '#0c5f63', tint: '#dff1f0' },
  { id: 'restaurant', label: 'Restaurant', sampleName: 'Saffron Table', links: ['Menu', 'Private dining', 'Visit'], headline: 'A long table and a slow dinner', text: 'North Indian cooking, served to share.', cta: 'Reserve a table', points: [['Dinner', 'Seven till late'], ['Events', 'Up to forty guests'], ['Takeaway', 'Order by phone']], accent: '#8f1d3a', tint: '#fbe9e4' },
]

const gh = 'https://github.com/sarthak-gupta096/'
const li = 'https://www.linkedin.com/posts/sarthak-gupta-4b5b1921b_'

export interface Project {
  id: string
  title: string
  kind: string
  when?: string
  text: string
  points?: string[]
  tech: string
  github?: string
  linkedin?: string
}

export const caseStudies: Project[] = [
  {
    id: 'jobsyncr', title: 'JobSyncr', kind: 'Campus placement portal', when: 'Jan to Apr 2026',
    text: 'Students apply, companies post jobs and admins oversee everything, each from their own dashboard.',
    points: ['Database schema designed for students, companies, jobs and applications', 'APIs that check each user’s role', 'Fewer repeat API calls, through Vue state management'],
    tech: 'Vue.js, Flask, SQLAlchemy, PostgreSQL, Redis, Celery',
    github: gh + 'Placement_Portal_Application-IITMBS-',
    linkedin: li + 'iitmbs-datascience-systemarchitecture-ugcPost-7459953901723787264-lAqg/',
  },
  {
    id: 'household', title: 'A-Z Household Services', kind: 'Home services booking platform', when: 'Sept to Dec 2024',
    text: 'Customers search for a professional and book a visit. Admins follow bookings, revenue and utilisation on one dashboard.',
    points: ['Secure sign-in for customers and professionals', 'Live search and filtering', 'Admin charts for bookings and revenue'],
    tech: 'Flask, SQLAlchemy, SQLite, Bootstrap, Chart.js',
    github: gh + 'A-Z-Household-Management-Application-IITMBS',
    linkedin: li + 'webdevelopment-iitmadras-project-activity-7277390940577640449-TvG3',
  },
  {
    id: 'uidai', title: 'UIDAI Data Hackathon', kind: 'Biometric analytics dashboard', when: '2026',
    text: 'A messy biometric dataset, cleaned and turned into a multi-page dashboard that non-technical people can use.',
    points: ['Missing values, duplicates and inconsistencies resolved', 'Trends by state, age group and time', 'Heat map that shows low-enrolment regions'],
    tech: 'Power BI, DAX, Power Query',
    github: gh + 'UIDAI-Data-Hackathon-2026-Biometric-Analytics-Dashboard',
    linkedin: li + 'uidaihackathon-bigdata-datadrishti-activity-7435571589355720704-V28M',
  },
]

export const moreProjects: Project[] = [
  {
    id: 'comments', title: 'Comment Category Prediction', kind: 'Text classification',
    text: 'Sorts user comments into categories, including very rare ones, by letting two balanced models vote.',
    tech: 'Python, scikit-learn, LightGBM',
    github: gh + 'Comment-Category-Prediction-Challenge-IITM-Jan-2026',
    linkedin: li + 'machinelearning-datascience-commentprediction-ugcPost-7460255386512691200-P6WI/',
  },
  {
    id: 'mcq', title: 'Smart MCQ Solver', kind: 'Answer ranking',
    text: 'Ranks the three most likely answers to a multiple-choice question, comparing three modelling approaches.',
    tech: 'NumPy, Sentence Transformers, DeBERTa',
  },
  {
    id: 'exam', title: 'Student Exam Performance', kind: 'Dashboard',
    text: 'Pass rates, score spread and subject results in one report, with drill-down by student group.',
    tech: 'Power BI, DAX, Excel',
    linkedin: li + 'powerbi-datavisualization-learningjourney-activity-7361232770913693696-Za_R',
  },
]

export const services = [
  { what: 'Business websites', detail: 'A fast, clear site that works on every phone and tells customers what you offer and how to reach you.', href: '#top', link: 'Try the sample' },
  { what: 'Web applications', detail: 'Logins, bookings, listings and admin panels, built on a database designed for how you work.', href: '#jobsyncr', link: 'See JobSyncr' },
  { what: 'Dashboards and reports', detail: 'Your spreadsheets cleaned up and turned into a report the whole team can read.', href: '#uidai', link: 'See the UIDAI dashboard' },
  { what: 'Machine learning features', detail: 'Sorting messages, ranking answers and similar jobs, added to your site or run on their own.', href: '#comments', link: 'See comment sorting' },
]

export const steps = [
  { title: 'Brief', text: 'You tell me what you sell, who buys it and what the site has to do.' },
  { title: 'Plan', text: 'You see the layout first, while changes are quick to make.' },
  { title: 'Build', text: 'You follow progress on a private link and send me your comments.' },
  { title: 'Launch', text: 'The site goes live on your own address.' },
]

export const tools = [
  ['Websites and apps', 'JavaScript, Vue.js, React, HTML, CSS, Flask REST APIs, Bootstrap'],
  ['Databases', 'PostgreSQL, SQLite, MongoDB, SQLAlchemy'],
  ['Data and dashboards', 'Python, pandas, SQL, Power BI, Excel, Chart.js'],
  ['Machine learning', 'scikit-learn, LightGBM, PyTorch, Sentence Transformers'],
]
