import Header from './components/layout/Header/Header'
import Hero from './sections/Hero/Hero'
import Services from './sections/Services/Services'
import About from './sections/About/About'

function App() {
  return (
    <>
      <Header />

      <main id="inicio">
        <Hero />
        <Services />
        <About />
      </main>
    </>
  )
}

export default App
