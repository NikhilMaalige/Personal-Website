function Competitions() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Competitions</h1>
          <p className="page-subtitle">Competitions and achievements</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content">
              <h2>Competition Highlights</h2>
              {/* <p>
                [Add information about your competition participation here. Include competition names, 
                dates, your role/team, and achievements.]
              </p> */}

              <div className="competition-item">
                <h3>Counterspell Game Jam 2024</h3>
                <p>
                  Hackathon type competition where I developed a multiplayer game using Unity with a team of 4 members. We won 2nd place at the competition.
                </p>
              </div>

              <div className="competition-item">
                <h3>HackMHS X 2025</h3>
                <p>
                  A hackathon where we were tasked with creating a project that adresses small business problems. My team created an app that helps small businesses manage their inventory and sales. We won 2nd place in the competition.
                </p>
              </div>

              <div className="competition-item">
                <h3>Congressional App Challenge 2025</h3>
                <p>
                  An app development competition where I created an app that helps users track any recalls on their purchased products. The review process is ongoing.
                </p>
              </div>

              {/* <h2>Awards & Recognition</h2>
              <p>
                [List any awards, prizes, or recognition you've received from competitions. 
                Include details about what you won and what it means to you.]
              </p>

              <h2>Lessons Learned</h2>
              <p>
                [Share what you've learned from participating in competitions. What skills did you develop? 
                What challenges did you overcome?]
              </p> */}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Competitions

