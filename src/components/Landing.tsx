import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              ABDUL
              <br />
              <span>REHMAN</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>IT Officer | Network Engineer</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Mobile Apps</div>
              <div className="landing-h2-2">Desktop Apps</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Web Apps</div>
              <div className="landing-h2-info-1">Full-stack Development</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
