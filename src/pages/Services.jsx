import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';
import TrustStrip from '../components/TrustStrip';
import { ArrowRight } from 'lucide-react';

const Services = () => {
    return (
        <div className="services-overview-page">
            <section className="section">
                <div className="container">
                    <div className="section-header text-center">
                        <h1>Electrical Services</h1>
                        <p>Electrical services for established homes in North East Adelaide.</p>
                        <p>Select a service to learn more.</p>
                    </div>

                    <div className="services-grid-large">
                        {servicesData.map((service) => {
                            const Icon = service.icon;
                            return (
                                <Link to={`/services/${service.slug}`} key={service.slug} className="service-card-large">
                                    <div className="icon-box">
                                        <Icon size={40} color="#6482ad" strokeWidth={1.5} />
                                    </div>
                                    <div className="card-body">
                                        <h3>{service.title}</h3>
                                        <p>{service.shortDescription}</p>
                                    </div>
                                    <div className="card-footer">
                                        <span>View Details</span>
                                        <ArrowRight size={18} />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <div className="container">
                <section className="reviews-strip section">
                    <h3 className="text-center">Trusted by homeowners across North East Adelaide</h3>
                    {/* Reusing the placeholder logic for now */}
                    <div className="reviews-grid">
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Professional and timely."</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Explained everything clearly."</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Fixed layout issues nicely."</div>
                    </div>
                </section>
            </div>

            <TrustStrip />

            <style>{`
        .text-center { text-align: center; }
        
        .section-header {
           margin-bottom: 4rem;
        }

        .services-grid-large {
           display: grid;
           grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
           gap: 2rem;
        }

        .service-card-large {
           background-color: var(--color-card-bg);
           padding: 2.5rem;
           border-radius: 8px;
           display: flex;
           flex-direction: column;
           gap: 1.5rem;
           transition: transform 0.2s, background-color 0.2s;
           border: 1px solid transparent;
        }

        .service-card-large:hover {
           transform: translateY(-5px);
           background-color: #2a2a2a;
           border-color: var(--color-border);
        }

        .icon-box {
           background-color: rgba(100, 130, 173, 0.1);
           width: 80px;
           height: 80px;
           border-radius: 50%;
           display: flex;
           align-items: center;
           justify-content: center;
           margin-bottom: 0.5rem;
        }

        .card-body h3 {
           margin-bottom: 0.5rem;
           color: white;
        }

        .card-footer {
           margin-top: auto;
           display: flex;
           align-items: center;
           gap: 0.5rem;
           color: var(--color-primary-blue);
           font-weight: 500;
           font-size: 0.9rem;
        }

        .reviews-strip {
           border-top: 1px solid var(--color-border);
        }

        .reviews-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
           gap: 1.5rem;
           margin-top: 2rem;
        }
        
        .review-card-placeholder {
           background: var(--color-card-bg);
           padding: 1.5rem;
           border-radius: 6px;
           text-align: center;
        }
      `}</style>
        </div>
    );
};

export default Services;
