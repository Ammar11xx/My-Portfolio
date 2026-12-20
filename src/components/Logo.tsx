interface LogoProps {
  href?: string
  label?: string
}

/** Brand lockup: the JR monogram tile plus the wordmark. */
export function Logo({ href = '#top', label }: LogoProps) {
  return (
    <a className="logo" href={href} aria-label={label ?? 'Ammar JR — home'}>
      <span className="logo-mark" aria-hidden="true">
        JR
      </span>
      <span className="logo-text" aria-hidden="true">
        Ammar<span className="logo-text__accent"> JR</span>
      </span>
    </a>
  )
}
