import "./Appointment.css";

function Appointment() {
  return (

    <section className="appointment-section">

      <h1>Book Appointment</h1>

      <p className="appointment-text">
        Schedule your appointment with our expert doctors
      </p>

      <form className="appointment-form">

        <input
          type="text"
          placeholder="Enter Your Name"
        />

        <input
          type="email"
          placeholder="Enter Your Email"
        />

        <input
          type="text"
          placeholder="Enter Phone Number"
        />

        <input
          type="date"
        />

        <textarea
          placeholder="Describe Your Problem"
        ></textarea>

        <button>

          Book Appointment

        </button>

      </form>

    </section>
  );
}

export default Appointment;