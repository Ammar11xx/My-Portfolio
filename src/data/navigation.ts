/** Section order shared by the navbar, mobile menu, and footer. */
export const navItems = [
  { id: 'top', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
] as const

export type NavKey = (typeof navItems)[number]['key']
export type NavId = (typeof navItems)[number]['id']

/** Sections observed by the scroll spy (the hero is represented by "top"). */
export const spySections: NavId[] = ['about', 'skills', 'projects', 'contact']
