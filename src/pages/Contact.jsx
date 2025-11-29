function Contact() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Contact & Links</h1>
          <p className="page-subtitle">Get in touch and connect with me</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content">
              <h2>Contact Information</h2>
              <div className="contact-info">
                <p><strong>Email:</strong> nmaalige@gmail.com</p>
              </div>

              <h2>Social Media Links</h2>
              <div className="social-links">
                {/* <p>
                  <strong>LinkedIn:</strong> 
                  <a href="#" target="_blank" rel="noopener noreferrer">[Your LinkedIn profile URL]</a>
                </p> */}
                <p>
                  <strong>GitHub: </strong> 
                  <a href="#" target="_blank" rel="noopener noreferrer">https://github.com/NikhilMaalige</a>
                </p>
              </div>

              <h2>Advisors & Mentors</h2>

              <div className="advisor-item">
                <h3>Carlos Nodarse - Engineering & Research Teacher at Bergen County Academies</h3>
                <p>
                  He has helped me with various projects and provided invaluable guidance throughout my high school years.

                  carnod@bergen.org
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact

