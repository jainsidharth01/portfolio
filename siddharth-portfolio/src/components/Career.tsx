import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Chatbot Hackathon Winner</h4>
                <h5>National Level Hackathon</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed an AI-powered chatbot using modern AI APIs and
              conversational logic. Focused on building intelligent responses
              and solving real-world user interaction problems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack & Backend Projects</h4>
                <h5>Personal & Academic Projects</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built multiple web applications including a recipe platform,
              weather application, and AI-integrated systems using modern APIs
              and full-stack development practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cloud & DevOps Exploration</h4>
                <h5>Infrastructure & Deployment</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Worked with Linux environments, Docker containers, and cloud
              deployments to understand application infrastructure, CI/CD
              workflows, and scalable system deployment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
