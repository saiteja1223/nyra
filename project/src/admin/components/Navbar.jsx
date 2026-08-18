import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo">N</span>
          <span className="navbar__name">Nyra Admin</span>
        </Link>
        <nav className="navbar__links">
          <Link to="/adminhome" className={pathname === '/' ? 'active' : ''}>Projects</Link>
          <Link to="/projects/new" className={pathname === '/projects/new' ? 'active' : ''}>New Project</Link>
        </nav>
      </div>
    </header>
  );
}
