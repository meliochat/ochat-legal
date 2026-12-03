import Header from './components/layout/Header/Header'
import Footer from './components/layout/Footer/Footer'
import Hero from './sections/Hero/Hero'
import Services from './sections/Services/Services'
import About from './sections/About/About'
import FAQ from './sections/FAQ/FAQ'
import Contact from './sections/Contact/Contact'
import { useScrollReveal } from './hooks/useScrollReveal'
import styles from './App.module.css'

function App() {
  useScrollReveal()
  return (
    <>
      <a href="#inicio" className={styles.skipLink}>
        Saltar al contenido principal
      </a>

      <Header />

      <main id="inicio">
        <Hero />
        <Services />
        <About />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
