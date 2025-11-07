import { navLinks } from "./constants"; 

const NavBar = () => {
  return (
    <header className="navbar">
      <nav className="navbar__container">
        {/* Logo */}
        <a href="/" className="navbar__logo">
          <img src="/logo.svg" alt="Apple Logo" />
        </a>

        {/* Links */}
        <ul className="navbar__links">
          {navLinks.map((item) => (
            <li key={item.label} className="navbar__item">
              <a href={item.href} className="navbar__link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;