import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">WELCOME TO NOVA UNIVERSITY</p>
          <h1>Shape Your Future.</h1>
          <p className="hero-text">
            A modern university focused on learning, innovation,
            research and real-world opportunities.
          </p>
          <Link to="/academics" className="primary-button">
            Explore Programs
          </Link>
        </div>
      </section>

      <section className="stats">
        <div><strong>50+</strong><span>Programs</span></div>
        <div><strong>100+</strong><span>Research Projects</span></div>
        <div><strong>30+</strong><span>Student Clubs</span></div>
        <div><strong>90%+</strong><span>Placement Rate</span></div>
      </section>

      <section className="content-section">
        <p className="eyebrow">WHY NOVA</p>
        <h2>Education beyond the classroom</h2>
        <p>
          Nova University combines strong academics with research,
          practical learning, student activities and career opportunities.
        </p>

        <div className="card-grid">
          <div className="card">
            <h3>Modern Academics</h3>
            <p>Industry-relevant programs designed for today's careers.</p>
          </div>
          <div className="card">
            <h3>Research</h3>
            <p>Students get opportunities to work on meaningful projects.</p>
          </div>
          <div className="card">
            <h3>Campus Life</h3>
            <p>Clubs, events, sports and activities for a balanced experience.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;