import { NavLink } from 'react-router-dom';
import { useState } from 'react';

function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/saved', label: 'Saved' },
    { path: '/digest', label: 'Digest' },
    { path: '/settings', label: 'Settings' },
    { path: '/proof', label: 'Proof' },
  ];

  return (
    <nav className="nav">
      <div className="nav-container">
        <NavLink to="/" className="nav-brand">
          Job Notification Tracker
        </NavLink>

        {/* Desktop Navigation */}
        <div className="nav-links desktop">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="nav-mobile-menu">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? 'nav-link mobile active' : 'nav-link mobile'
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        .nav {
          background-color: var(--color-background-white);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-container {
          max-width: var(--max-width-container);
          margin: 0 auto;
          padding: 0 var(--space-2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }

        .nav-brand {
          font-family: var(--font-serif);
          font-size: var(--text-lg);
          font-weight: 600;
          color: var(--color-text-primary);
          text-decoration: none;
        }

        .nav-brand:hover {
          color: var(--color-accent);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .nav-links.desktop {
          display: flex;
        }

        .nav-link {
          font-size: var(--text-base);
          color: var(--color-text-secondary);
          text-decoration: none;
          padding: var(--space-1) 0;
          position: relative;
          transition: color var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--color-text-primary);
        }

        .nav-link.active {
          color: var(--color-text-primary);
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          background-color: var(--color-accent);
        }

        .nav-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 32px;
          height: 32px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .hamburger-line {
          display: block;
          width: 24px;
          height: 2px;
          background-color: var(--color-text-primary);
          transition: all var(--transition-fast);
        }

        .nav-mobile-menu {
          display: none;
          flex-direction: column;
          padding: var(--space-2);
          border-top: 1px solid var(--color-border);
          background-color: var(--color-background-white);
        }

        .nav-link.mobile {
          padding: var(--space-2) 0;
          border-bottom: 1px solid var(--color-border-subtle);
        }

        .nav-link.mobile:last-child {
          border-bottom: none;
        }

        .nav-link.mobile.active::after {
          bottom: 8px;
        }

        @media (max-width: 768px) {
          .nav-links.desktop {
            display: none;
          }

          .nav-hamburger {
            display: flex;
          }

          .nav-mobile-menu {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}

export default Navigation;
