import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/subjects">Subjects</Link>
      <Link to="/timetable">Timetable</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
};

export default Navbar;