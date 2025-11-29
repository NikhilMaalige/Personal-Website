import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Nikhil Maalige's Personal Website</h1>
          <p className="hero-subtitle">Showcasing my accomplishments, projects, and journey</p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">Learn More About Me</Link>
            <Link to="/contact" className="btn btn-secondary">Get In Touch</Link>
          </div>
        </div>
      </section>

      <section className="quick-links">
        <div className="container">
          <h2>Explore My Journey</h2>
          <div className="cards-grid">
            <div className="card">
              <h3>About Me</h3>
              <p>Learn about my background, interests, and personal journey.</p>
              <Link to="/about" className="card-link">View Page</Link>
            </div>
            <div className="card">
              <h3>Career Interest</h3>
              <p>Discover my professional aspirations and career goals.</p>
              <Link to="/career-interest" className="card-link">View Page</Link>
            </div>
            <div className="card">
              <h3>Engineering Projects</h3>
              <p>Explore the technical projects I've worked on.</p>
              <Link to="/engineering-projects" className="card-link">View Page</Link>
            </div>
            <div className="card">
              <h3>Competitions</h3>
              <p>See my participation and achievements in various competitions.</p>
              <Link to="/competitions" className="card-link">View Page</Link>
            </div>
            <div className="card">
              <h3>Knowledge/Skills</h3>
              <p>Overview of my technical skills and expertise.</p>
              <Link to="/knowledge-skills" className="card-link">View Page</Link>
            </div>
            <div className="card">
              <h3>Education</h3>
              <p>My academic background and educational achievements.</p>
              <Link to="/education" className="card-link">View Page</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

