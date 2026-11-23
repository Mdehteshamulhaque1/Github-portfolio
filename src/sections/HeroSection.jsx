import { FiDownload, FiGithub, FiLinkedin, FiCode } from 'react-icons/fi'
import PlatformMap from '../components/PlatformMap'

function HeroSection({ profile, highlights, projects, mapNodes, mapLayers }) {
  const socials = [
    profile.github && { label: 'GitHub', href: profile.github, icon: FiGithub },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin, icon: FiLinkedin },
    profile.leetcode && { label: 'LeetCode', href: profile.leetcode, icon: FiCode },
  ].filter(Boolean)

  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="wrap">
        <div className="hero-top">
          <div>
            <p className="hero-role">
              {profile.title} in {profile.location.split(',')[0]}
            </p>
            <h1 id="hero-name" className="hero-name">
              {profile.name}
            </h1>
          </div>
          <div className="hero-side">
            <p className="hero-headline">{profile.headline}</p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                See the work
              </a>
              <a href={profile.resumeFile} download className="btn btn-ghost">
                <FiDownload size={15} aria-hidden="true" /> Résumé
              </a>
              <ul className="hero-links">
                {socials.map(({ label, href, icon }) => {
                  const Icon = icon
                  return (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>

        <PlatformMap projects={projects} nodes={mapNodes} layers={mapLayers} />

        <dl className="highlights">
          {highlights.map((h) => (
            <div key={h.label}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default HeroSection
