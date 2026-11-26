import { Helmet } from 'react-helmet-async'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import WorkSection from './sections/WorkSection'
import AboutSection from './sections/AboutSection'
import AISection from './sections/AISection'
import ExperienceSection from './sections/ExperienceSection'
import ContactSection from './sections/ContactSection'
import {
  aiEngineering,
  experience,
  highlights,
  mapLayers,
  mapNodes,
  profile,
  projects,
  recognition,
  toolbox,
} from './data/portfolioData'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Helmet>
        <title>{`${profile.name}, ${profile.title}`}</title>
      </Helmet>
      <a href="#work" className="skip">
        Skip to the work
      </a>
      <Navigation theme={theme} onToggleTheme={toggleTheme} name={profile.name} availability={profile.availability} />
      <main>
        <HeroSection
          profile={profile}
          highlights={highlights}
          projects={projects}
          mapNodes={mapNodes}
          mapLayers={mapLayers}
        />
        <AboutSection profile={profile} toolbox={toolbox} />
        <AISection ai={aiEngineering} />
        <WorkSection projects={projects} />
        <ExperienceSection experience={experience} recognition={recognition} />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  )
}

export default App
