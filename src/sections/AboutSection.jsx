import SectionHeading from '../components/SectionHeading'

function AboutSection({ profile, toolbox }) {
  return (
    <section id="about" className="sec" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="photo" width="320" height="400" />
          <div>
            <SectionHeading id="about-title" title="About" />
            <div className="prose about-text">
              {profile.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl className="facts">
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="toolbox">
          <h3>Toolbox, by layer</h3>
          <div className="toolbox-grid">
            {toolbox.map((group) => (
              <div key={group.layer} className="tool-col">
                <h4>{group.layer}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
