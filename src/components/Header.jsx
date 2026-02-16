import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    const toggleMenu = () => setIsOpen(!isOpen);

    // Close menu when route changes
    React.useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <header className="header">
            <div className="container header-container">
                {/* Logo */}
                <Link to="/" className="logo">
                    LUCID ELECTRICAL
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className="nav-link">
                            {link.name}
                        </Link>
                    ))}

                    <div className="header-actions">
                        <a href="tel:0400000000" className="phone-link">
                            <Phone size={18} />
                            <span>04xx xxx xxx</span>
                        </a>
                        {/* Primary Contact Button if needed, or just relying on Nav */}
                    </div>
                </nav>

                {/* Mobile Menu Toggle */}
                <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    {isOpen ? <X size={24} color="white" /> : <Menu size={24} color="white" />}
                </button>

                {/* Mobile Nav Overlay */}
                <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
                    <nav className="mobile-nav-links">
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.path} className="mobile-link">
                                {link.name}
                            </Link>
                        ))}
                        <a href="tel:0400000000" className="mobile-phone-link">
                            <Phone size={20} />
                            Call 04xx xxx xxx
                        </a>
                    </nav>
                </div>
            </div>

            <style>{`
        .header {
          background-color: var(--color-background-dark);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 1000;
          padding: 1rem 0;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-weight: 700;
          font-size: 1.25rem;
          color: white;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          color: var(--color-text-main);
          font-weight: 500;
          font-size: 0.95rem;
        }

        .nav-link:hover {
          color: white;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-left: 1rem;
        }

        .phone-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-primary-blue);
          font-weight: 600;
          transition: color 0.2s;
        }

        .phone-link:hover {
          color: white;
        }

        .mobile-toggle {
          display: none;
        }

        .mobile-nav {
          position: fixed;
          top: 73px; /* Header height approx */
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--color-background-dark);
          transform: translateX(100%);
          transition: transform 0.3s ease-in-out;
          z-index: 999;
          padding: 2rem;
        }

        .mobile-nav.open {
          transform: translateX(0);
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
          text-align: center;
        }

        .mobile-link {
          font-size: 1.5rem;
          font-weight: 600;
          color: white;
        }

        .mobile-phone-link {
          margin-top: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.2rem;
          color: var(--color-primary-blue);
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
