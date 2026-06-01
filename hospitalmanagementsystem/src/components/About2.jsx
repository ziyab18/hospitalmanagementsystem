import "./About2.css";

import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.jpg";
import service3 from "../assets/service3.jpg";
import service4 from "../assets/service4.jpg";

function About2() {
  return (
    <section className="offer-section">

      <h1>What We Offer</h1>

      <p className="offer-text">
        We provide high-quality healthcare services
        with modern technology and expert doctors.
      </p>

      <div className="offer-container">

        <div className="offer-card">

          <img src={service1} alt="service" />

          <h3>Emergency Care</h3>

        </div>

        <div className="offer-card">

          <img src={service2} alt="service" />

          <h3>ICU Facility</h3>

        </div>

        <div className="offer-card">

          <img src={service3} alt="service" />

          <h3>Qualified Doctors</h3>

        </div>

        <div className="offer-card">

          <img src={service4} alt="service" />

          <h3>Medical Support</h3>

        </div>

      </div>

    </section>
  );
}

export default About2;