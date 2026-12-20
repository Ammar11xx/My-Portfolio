interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  note?: string
  /** id applied to the h2 so the parent section can use aria-labelledby. */
  titleId: string
}

export function SectionHeading({ index, eyebrow, title, note, titleId }: SectionHeadingProps) {
  return (
    <header className="section-head">
      <div className="section-head__main">
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          <span className="eyebrow__line" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h2 className="section-title" id={titleId}>
          {title}
        </h2>
      </div>
      {note ? <p className="section-note">{note}</p> : null}
    </header>
  )
}
