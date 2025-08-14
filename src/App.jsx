import Hero from './components/Hero'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

function App() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />
      <div className="py-12">
        <Skills />
        <Experience />
        <Projects />
        <Testimonials />
        <Education />
        <Certifications />
        <Contact />
      </div>
    </div>
  )
}

export default App