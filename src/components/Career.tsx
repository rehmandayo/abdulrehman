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
                <h4>IT Officer & Network Engineer</h4>
                <h5>Shaheen Insurance Company Pvt Ltd</h5>
              </div>
              <h3>August 2022 – Present</h3>
            </div>
            <p>
              Provide day-to-day IT support, manage workstations, printers, and
              network infrastructure, and monitor system performance. Maintain user
              accounts and security policies with Active Directory, support internal
              business systems, and assist with server management and backup
              procedures.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web & App Development</h4>
                <h5>PHP, Laravel, ASP.NET, Flutter</h5>
              </div>
              <h3>Projects</h3>
            </div>
            <p>
              Built business web applications with Laravel and ASP.NET Razor Pages,
              designed mobile app interfaces with Flutter and Dart, and integrated
              systems using MySQL, MongoDB, and Supabase.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certified Computer Engineer</h4>
                <h5>Aptech Computer Education</h5>
              </div>
              <h3>ACCP</h3>
            </div>
            <p>
              Gained practical experience in programming, database management,
              system development, and cloud-based platforms with applied projects
              in software and infrastructure development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
