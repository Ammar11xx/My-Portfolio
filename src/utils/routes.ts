/** True when the current pathname is the single-page home route. */
export function isHomePath(pathname: string = window.location.pathname): boolean {
  const path = pathname.replace(/\/+$/, '') || '/'
  return path === '/' || path === '/index.html'
}
