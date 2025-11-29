function EngineeringProjects() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Engineering Projects</h1>
          <p className="page-subtitle">Technical projects and engineering work</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content">
              <h2>Featured Projects</h2>
              {/* <p>
                [Add descriptions of your featured engineering projects here. Include project names, 
                descriptions, technologies used, and key achievements.]
              </p> */}

              <div className="project-item">
                <h3>ServeSmart</h3>
                <p>
                  Informs small businesses on the expected number of customers based on historical data and events happening in the area. Then gives them recommendations on the food they should prepare for the day using machine learning.
                </p>
              </div>

              <div className="project-item">
                <h3>Receptify</h3>
                <p>
                  Allows users to scan grocery receipts to track their spending habits and nutritional intake over time. Utilizes OCR technology to extract data from receipts and provides insights through data visualization. This includes recalls that are associated with purchased products.
                </p>
              </div>

              <div className="project-item">
                <h3>A Resonance-Matching Wearable for Parkinson's Tremor Suppression and Multi-Symptom Motor Assessment</h3>
                <p>
                  A wearable device that uses vibration to suppress tremors in Parkinson's patients. The device matches the resonance frequency of the tremors to reduce their amplitude, improving the quality of life for users. It also can measure the severity of the disease through motor assessment.
                </p>
              </div>
{/* 
              <h2>Other Projects</h2>
              <p>
                [List additional projects or smaller engineering works you've completed. 
                You can organize these by category, technology, or timeline.]
              </p> */}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default EngineeringProjects

