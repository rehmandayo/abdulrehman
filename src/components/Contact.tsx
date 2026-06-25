import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:Abdul.rehmandayo432@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Email — Abdul.rehmandayo432@gmail.com
              </a>
            </p>
            <p>Phone — +92-0317-2895533</p>
            <h4>Education</h4>
            <p>BSc – In Process</p>
            <p>Intermediate – Completed in 2025</p>
            <p>Matriculation – Completed in 2021</p>
            <h4>Languages</h4>
            <p>English</p>
            <p>Urdu</p>
            <p>Sindhi</p>
          </div>
          <div className="contact-box">
            <h4>Skills</h4>
            <p>Flutter, Dart, React Native, PHP, Laravel, ASP.NET, MySQL, MongoDB</p>
            <p>Supabase, HTML, CSS, JavaScript, TypeScript, Angular, Next.js</p>
            <p>ASP.NET Razor Pages, ASP.NET MVC, Network Administration</p>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Abdul Rehman</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
