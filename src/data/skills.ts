import type { LocalizedText } from '../types'

export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'tools'

export interface SkillGroup {
  id: SkillGroupId
  title: LocalizedText
  blurb: LocalizedText
  items: string[]
}

/**
 * Skills are grouped by layer on purpose. No percentages are shown because
 * they would communicate confidence, not capability.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Frontend', ar: 'الواجهة الأمامية' },
    blurb: {
      en: 'Interfaces that stay fast, accessible, and responsive.',
      ar: 'واجهات سريعة وسهلة الوصول ومتجاوبة على كل الشاشات.',
    },
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'TypeScript', 'Vite'],
  },
  {
    id: 'backend',
    title: { en: 'Backend', ar: 'الخلفية' },
    blurb: {
      en: 'APIs, auth flows, and server logic that hold up.',
      ar: 'واجهات API ومصادقة ومنطق خادم مبني ليتحمّل.',
    },
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Session Management'],
  },
  {
    id: 'database',
    title: { en: 'Database', ar: 'قواعد البيانات' },
    blurb: {
      en: 'Schemas and queries shaped around the product.',
      ar: 'نماذج بيانات واستعلامات مبنية حول احتياجات المنتج.',
    },
    items: ['MongoDB', 'Mongoose', 'SQLite'],
  },
  {
    id: 'tools',
    title: { en: 'Tools & Testing', ar: 'الأدوات والاختبار' },
    blurb: {
      en: 'A workflow built for consistency and confidence.',
      ar: 'سير عمل يضمن الاتساق والثقة قبل النشر.',
    },
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'WebStorm',
      'pnpm',
      'ESLint',
      'Prettier',
      'Playwright',
      'API Testing',
      'End-to-End Testing',
    ],
  },
]

/** A compact list used by the ticker between sections. */
export const marqueeSkills = [
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'Mongoose',
  'REST APIs',
  'Authentication',
  'Playwright',
  'SQLite',
  'Vite',
  'Git',
]
