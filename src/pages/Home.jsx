import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';
import TrustStrip from '../components/TrustStrip';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <p className="hero-subtitle">LUCID Electrical</p>
                        <h1 className="hero-title">Licensed Electrical Work for Your Home in Adelaide’s North East</h1>
                        <p className="hero-text">
                            Looking for electrical work done properly in your home?
                            <br /><br />
                            We specialise in established homes — upgrading outdated switchboards, power points, lighting and fans, properly diagnosing ongoing electrical issues, and completing essential safety upgrades.
                        </p>
                        <Link to="/contact" className="btn btn-primary hero-cta">
                            Get your online quote today
                        </Link>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-image-placeholder">
                            <span>Hero Image Placeholder (Right Side)</span>
                        </div>

                        {/* Overlapping Form - Visual only for now, links to Contact */}
                        <div className="enquiry-card">
                            <h3>Enquiry Form</h3>
                            <p>(Fields provided separately)</p>
                            <Link to="/contact" className="btn btn-primary full-width">
                                Get Your Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <TrustStrip />

            {/* Services Grid */}
            <section className="section services-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Electrical Services</h2>
                        <p>Electrical services for established homes in North East Adelaide</p>
                    </div>

                    <div className="services-grid">
                        {servicesData.map((service) => {
                            const Icon = service.icon;
                            return (
                                <Link to={`/services/${service.slug}`} key={service.slug} className="service-card">
                                    <div className="icon-wrapper">
                                        <Icon size={32} color="#6482ad" strokeWidth={1.5} />
                                    </div>
                                    <div className="card-content">
                                        <h3>{service.title}</h3>
                                        <p>{service.shortDescription}</p>
                                    </div>
                                    <div className="card-arrow">
                                        <ArrowRight size={20} color="#444" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Reviews Placeholder */}
            <section className="section reviews-home">
                <div className="container">
                    <h3>Google Reviews</h3>
                    <div className="reviews-grid">
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Reliable and tidy."</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Fixed my switchboard quickly."</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Great communication."</div>
                    </div>
                </div>
            </section>

            <style>{`
        .hero {
          padding-top: 4rem;
          padding-bottom: 2rem;
          background: linear-gradient(to bottom, var(--color-background-dark), #1a1a1a);
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
        }

        .hero-subtitle {
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-primary-blue);
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .hero-title {
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .hero-text {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          max-width: 500px;
        }

        .hero-visual {
          position: relative;
        }

        .hero-image-placeholder {
          background-color: #222;
          height: 500px; /* Tall portrait style */
          width: 100%;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #555;
        }

        /* The overlapping enquiry card */
        .enquiry-card {
          position: absolute;
          bottom: 40px;
          left: -40px;
          background-color: #1a1a1a;
          padding: 2rem;
          border-radius: 12px;
          width: 320px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          border: 1px solid #333;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .service-card {
          background-color: var(--color-card-bg);
          padding: 2rem;
          border-radius: 8px;
          border: 1px solid transparent;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          height: 100%;
        }

        .service-card:hover {
          border-color: var(--color-primary-blue);
          transform: translateY(-2px);
          background-color: #2a2a2a;
        }

        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: white;
        }
        
        .service-card p {
          font-size: 0.95rem;
          margin-bottom: 0;
        }

        .card-arrow {
          margin-top: auto;
          align-self: flex-end;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .service-card:hover .card-arrow {
          opacity: 1;
        }

        @media (max-width: 900px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-text {
            margin: 0 auto 2rem;
          }
          
          .hero-visual {
            display: none; /* Hide complex overlapping layout on mobile for simplicity, or stack it */
          }

          .enquiry-card {
            position: static;
            width: 100%;
            margin-top: 2rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Home;
