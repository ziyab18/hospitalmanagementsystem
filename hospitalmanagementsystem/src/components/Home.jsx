import "./Home.css";

import bgImage from "../assets/accuray.jpg";

function Home() {
  return (

    <section id="home" className="home"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >

      <div className="overlay">

        <h1>City Hospital</h1>

        <p>
          Trusted Healthcare Services
        </p>

        <button>Book Appointment</button>

      </div>

    </section>
  );
}

export default Home;