import SectionHeading from '../components/SectionHeading'

function ExperienceSection({ experience, recognition }) {
  return (
    <section id="experience" className="sec" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHeading id="exp-title" title="Experience" />
        {experience.map((job) => (
          <article key={job.company} className="job">
            <header className="job-side">
              <p className="job-when">{job.period}</p>
              <h3>{job.role}</h3>
              <p className="job-org">{job.company}</p>
              <p className="job-where">{job.location}</p>
            </header>
            <div>
              <p className="job-summary">{job.summary}</p>
              <ul className="list">
                {job.work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <ul className="tags mt">
                {job.tools.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div className="job creds">
          <h3 className="job-side">Achievements and certifications</h3>
          <ul className="cred-list">
            {recognition.map((c) => (
              <li key={c.title}>
                <p className="cred-title">{c.title}</p>
                <p className="cred-meta">{c.meta}</p>
                <p className="cred-detail">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
