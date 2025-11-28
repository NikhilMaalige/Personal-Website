import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import CareerInterest from './pages/CareerInterest'
import EngineeringProjects from './pages/EngineeringProjects'
import Competitions from './pages/Competitions'
import KnowledgeSkills from './pages/KnowledgeSkills'
import Education from './pages/Education'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/career-interest" element={<CareerInterest />} />
          <Route path="/engineering-projects" element={<EngineeringProjects />} />
          <Route path="/competitions" element={<Competitions />} />
          <Route path="/knowledge-skills" element={<KnowledgeSkills />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

