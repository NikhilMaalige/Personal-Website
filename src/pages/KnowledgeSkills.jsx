function KnowledgeSkills() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Knowledge & Skills</h1>
          <p className="page-subtitle">Technical expertise and competencies</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content">
              <h2>Technical Skills</h2>
              {/* <p>
                [List your technical skills here. You can organize them by category such as programming languages, 
                software tools, frameworks, etc.]
              </p> */}

              <div className="skills-category">
                <h3>Programming Languages</h3>
                <p>
                  Proficient - Python, Java, C, JavaScript <br />
                  Familiar - HTML, CSS <br />
                  Learning - Scheme
                </p>
              </div>

              <div className="skills-category">
                <h3>Software & Tools</h3>
                <p>
                  React JS, Node.js, Git, Fusion 360, Express.js, MongoDB
                </p>
              </div>

              {/* <h2>Soft Skills</h2>
              <p>
                [Describe your soft skills such as communication, teamwork, problem-solving, leadership, etc.]
              </p>

              <h2>Areas of Expertise</h2>
              <p>
                [List your areas of expertise or specialization. What domains or fields do you have deep knowledge in?]
              </p>

              <h2>Continuous Learning</h2>
              <p>
                [Share what you're currently learning or skills you're developing. Show your commitment to growth 
                and staying current in your field.]
              </p> */}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default KnowledgeSkills

