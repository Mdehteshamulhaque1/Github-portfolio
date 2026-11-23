function SectionHeading({ id, title, lede }) {
  return (
    <div className="sec-head">
      <h2 id={id}>{title}</h2>
      {lede ? <p>{lede}</p> : null}
    </div>
  )
}

export default SectionHeading
