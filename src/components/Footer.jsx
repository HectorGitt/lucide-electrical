import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h3 className="footer-logo">LUCID ELECTRICAL</h3>
                        <p>Your local electrician in North East Adelaide.</p>
                        <p className="license">Electrical Licence: PGE 330738</p>
                    </div>

                    <div className="footer-links">
                        <h4>Navigation</h4>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/services">Services</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                    <div className="footer-services">
                        <h4>Services</h4>
                        <Link to="/services/switchboard-upgrades">Switchboards</Link>
                        <Link to="/services/fault-finding">Fault Finding</Link>
                        <Link to="/services/lighting-upgrades">Lighting</Link>
                        <Link to="/services/power-points">Power Points</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Lucid Electrical. All rights reserved.</p>
                    <div className="footer-legal">
                        <Link to="/terms">Terms of Trade</Link>
                    </div>
                </div>
            </div>

            <style>{`
        .footer {
          background-color: #000;
          padding: 4rem 0 2rem;
          margin-top: auto;
          border-top: 1px solid var(--color-border);
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 2rem;
        }

        .footer-logo {
          color: white;
          margin-bottom: 1rem;
        }

        .license {
          color: var(--color-primary-blue);
          font-weight: 500;
          margin-top: 0.5rem;
        }

        .footer-links, .footer-services {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links h4, .footer-services h4 {
          color: white;
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .footer-links a, .footer-services a {
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }

        .footer-links a:hover, .footer-services a:hover {
          color: white;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid #222;
          color: #666;
          font-size: 0.85rem;
        }

        .footer-legal a:hover {
          color: white;
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
