import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ExperienceTimeline from './components/ExperienceTimeline'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Leadership from './components/Leadership'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg-primary noise-bg">
      {/* Global grid background */}
      <div
        className="fixed inset-0 bg-grid bg-grid pointer-events-none"
        style={{ opacity: 0.6 }}
      />
      {/* Ambient top glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <ExperienceTimeline />
          <Projects />
          <TechStack />
          <Leadership />
        </main>
        <Footer />
      </div>
    </div>
  )
}
