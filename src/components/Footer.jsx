import { useClock } from '../hooks/useClock'

function Footer({ profile }) {
  const time = useClock()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          {profile.name}, {new Date().getFullYear()}. Built with React and FastAPI. {time} in {profile.location}.
        </p>
        <p className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="#home">Back to top</a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
