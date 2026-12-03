import Header from './components/layout/Header/Header'
import Hero from './sections/Hero/Hero'
import Services from './sections/Services/Services'
import About from './sections/About/About'
import FAQ from './sections/FAQ/FAQ'

function App() {
  return (
    <>
      <Header />

      <main id="inicio">
        <Hero />
        <Services />
        <About />
        <FAQ />
      </main>
    </>
  )
}

export default App
