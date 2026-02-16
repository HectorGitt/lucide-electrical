import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { servicesData } from '../data/services';
import TrustStrip from '../components/TrustStrip';
import { CheckCircle } from 'lucide-react';

const ServiceTemplate = () => {
    const { slug } = useParams();
    const service = servicesData.find(s => s.slug === slug);

    if (!service) {
        return <div className="container section">Service not found</div>;
    }

    return (
        <div className="service-page">
            {/* Core Message / Hero */}
            <section className="section service-hero">
                <div className="container">
                    <div className="service-header">
                        <h1 className="service-title">{service.title}</h1>
                        <p className="service-subtitle">{service.shortDescription}</p>
                    </div>

                    <div className="core-message-box">
                        <h2 className="core-heading">{service.coreMessage.heading}</h2>
                        <p className="core-text">{service.coreMessage.subheading}</p>
                        <p className="core-question">{service.coreMessage.question}</p>
                    </div>
                </div>
            </section>

            <TrustStrip />

            {/* Main Content Block */}
            <section className="section main-content">
                <div className="container grid-2-col">
                    <div className="text-content">
                        {service.mainSection.content.map((paragraph, index) => (
                            <p key={index} className="main-paragraph">{paragraph}</p>
                        ))}

                        {service.secondBlock && (
                            <div className="second-block">
                                <h3>{service.secondBlock.title}</h3>
                                <p>{service.secondBlock.content}</p>
                            </div>
                        )}
                    </div>

                    <div className="image-content">
                        <div className="placeholder-image">
                            <span>{service.mainSection.imagePlaceholder}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reviews Placeholder (Global Component later) */}
            <section className="section reviews-section">
                <div className="container text-center">
                    <h3>Local Reviews</h3>
                    <p className="text-muted">(Google Reviews Component Placeholder)</p>
                    <div className="reviews-grid">
                        {/* Valid placeholder for review cards */}
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Great service!"</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Highly recommend."</div>
                        <div className="review-card-placeholder">⭐⭐⭐⭐⭐ "Very professional."</div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section cta-section">
                <div className="container text-center">
                    <h3 className="cta-heading">{service.cta}</h3>
                    <Link to="/contact" className="btn btn-primary cta-button">
                        Get your online quote
                    </Link>
                </div>
            </section>

            <style>{`
        .service-hero {
          padding-bottom: 2rem;
        }

        .service-title {
          color: var(--color-primary-blue);
          margin-bottom: 0.5rem;
        }
        
        .service-subtitle {
          font-size: 1.25rem;
          color: white;
          margin-bottom: 3rem;
        }

        .core-message-box {
          background-color: var(--color-card-bg);
          padding: 3rem;
          border-radius: 8px;
          border-left: 4px solid var(--color-primary-blue);
        }

        .core-heading {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .core-text {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
        }

        .core-question {
          font-weight: 700;
          color: white;
        }

        .grid-2-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .main-paragraph {
          font-size: 1.05rem;
          margin-bottom: 1.5rem;
        }

        .second-block {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid var(--color-border);
        }

        .second-block h3 {
          font-size: 1.5rem;
          color: white;
        }

        .placeholder-image {
          background-color: #2a2a2a;
          aspect-ratio: 4/3;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #555;
          border-radius: 8px;
          border: 1px dashed #444;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .review-card-placeholder {
          background: var(--color-card-bg);
          padding: 1.5rem;
          border-radius: 6px;
        }

        .cta-section {
          background-color: #151515;
        }

        .cta-heading {
          margin-bottom: 2rem;
          font-size: 2rem;
        }

        .cta-button {
          font-size: 1.2rem;
          padding: 1rem 2.5rem;
        }

        @media (max-width: 768px) {
          .grid-2-col {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .core-message-box {
            padding: 1.5rem;
          }

          .core-heading {
             font-size: 1.5rem;
          }

          .order-first-mobile {
            order: -1;
          }
        }
      `}</style>
        </div>
    );
};

export default ServiceTemplate;
