import "./Doctors.css";
import doctor1 from "../assets/doctor1.jpg";
import doctor2 from "../assets/doctor2.jpg";
import doctor3 from "../assets/doctor3.jpg";
import doctor4 from "../assets/doctor4.jpg";

function Doctors(){
    return(
        <section id="doctors" className="doctor-section">
            <h1> Our Expert Doctor</h1>
            <p className="doctor-text">
                Experienced specialist dedicated to your health
            </p>
            <div className="doctor-container">
                <div className="doctor-card">
                    <img src={doctor1} alt="doctor"/>
                    <h3> Dr.Raj Sharma</h3>
                      <p>Cardiologist</p>

        </div>

        <div className="doctor-card">

          <img src={doctor2} alt="doctor" />

          <h3>Dr. Priya Mehta</h3>

          <p>Neurologist</p>

        </div>

        <div className="doctor-card">

          <img src={doctor3} alt="doctor" />

          <h3>Dr. Aman Khan</h3>

          <p>Orthopedic Surgeon</p>
           </div>

        <div className="doctor-card">

          <img src={doctor4} alt="doctor" />

          <h3>Dr. Neha Verma</h3>

          <p>Pediatrician</p>

        </div>

                </div>
           
        </section>
    );
}
export default Doctors;