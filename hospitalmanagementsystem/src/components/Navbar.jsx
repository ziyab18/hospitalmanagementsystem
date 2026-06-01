import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h1 className="logo">City Hospital</h1>

      <ul className="nav-links">

        <li><a href="#home">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#doctor-section">Doctors</a></li>

        <li><a href="#footer">Contact</a></li>

      </ul>

    </nav>
  );
}

export default Navbar;