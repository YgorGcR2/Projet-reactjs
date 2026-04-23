import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">JOHN DOE</Link>

      <button className="navbar-toggler" type="button" onClick={() => setIsOpen(!isOpen)}>
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
        <ul className="navbar-nav ms-auto gap-3">
          <li className="nav-item"><Link className="nav-link active" to="/">HOME</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/services">SERVICES</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/portfolio">PORTFOLIO</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/contact">CONTACT</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/mentions">MENTIONS LÉGALES</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;