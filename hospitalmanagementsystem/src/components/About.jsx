import "./About.css";
import hospitalImage from "../assets/hospital.jpg";
function About(){
    return (
        <section id="about" className="about-section">
        <div className="about-image">
 <img src={hospitalImage} alt="hospital" />
        </div>
        <div className="about-content">
            <h1>About Us</h1>
            <p>
                 City Hospital provides trusted healthcare
          services with advanced medical technology
          and experienced doctors.
            </p>
            <br/>
            <p>
                 We offer emergency care, surgeries,
          diagnostics, ICU facilities, and
          personalized patient treatment.
            </p>
            <br/>
            <p>
                 Our mission is to provide affordable,
          safe, and high-quality healthcare
          services for every patient.
            </p>
        </div>
        </section>
    );
}
export default About;