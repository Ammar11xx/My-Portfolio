import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { LanguageProvider } from './context/LanguageProvider'
import { ThemeProvider } from './context/ThemeProvider'
import { useLanguage } from './hooks/useLanguage'
import { NotFound } from './pages/NotFound'
import { isHomePath } from './utils/routes'

function HomePage() {
  const { copy } = useLanguage()

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.a11y.skip}
      </a>
      <span className="page-noise" aria-hidden="true" />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

function Routes() {
  return isHomePath() ? <HomePage /> : <NotFound />
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Routes />
      </LanguageProvider>
    </ThemeProvider>
  )
}
