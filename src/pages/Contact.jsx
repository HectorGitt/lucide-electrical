import React from 'react';
import TrustStrip from '../components/TrustStrip';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // In future, this would integrate with ServiceM8
        alert('Form functionality would integrate here.');
    };

    return (
        <div className="contact-page">
            <section className="section contact-hero">
                <div className="container grid-2-col-contact">
                    <div className="text-content contact-info">
                        <h1>Contact</h1>
                        <p className="lead-text">Need electrical work done properly in your home?</p>

                        <div className="info-block">
                            <h3>Phone</h3>
                            <p className="phone-display">04xx xxx xxx</p>
                        </div>

                        <div className="info-block">
                            <h3>Email</h3>
                            <p>liam@lucidelectrical.au</p>
                        </div>

                        <div className="info-block">
                            <h3>Servicing</h3>
                            <p>North East Adelaide</p>
                            <p className="suburbs">Tea Tree Gully • Banksia Park • Golden Grove • Fairview Park • Highbury</p>
                        </div>
                    </div>

                    <div className="contact-form-wrapper">
                        <div className="form-card">
                            <h3>Get Your Online Quote Today</h3>
                            <form className="dummy-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input type="text" placeholder="Name" className="form-input" required />
                                    <input type="text" placeholder="Phone" className="form-input" required />
                                </div>
                                <input type="email" placeholder="Email" className="form-input" required />
                                <input type="text" placeholder="Suburb" className="form-input" />
                                <select className="form-input">
                                    <option>Select Service...</option>
                                    <option>Switchboard Upgrade</option>
                                    <option>Fault Finding</option>
                                    <option>Lighting</option>
                                    <option>Other</option>
                                </select>
                                <textarea placeholder="Tell me what you need done..." rows="4" className="form-input"></textarea>

                                <button type="submit" className="btn btn-primary full-width">Get your quote now</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <TrustStrip />

            <style>{`
        .grid-2-col-contact {
           display: grid;
           grid-template-columns: 1fr 1fr;
           gap: 4rem;
        }

        .contact-info {
           padding-top: 2rem;
        }

        .phone-display {
           font-size: 2rem;
           font-weight: 700;
           color: white;
           margin-top: 0.5rem;
        }

        .info-block {
           margin-bottom: 2.5rem;
        }

        .info-block h3 {
           font-size: 0.9rem;
           text-transform: uppercase;
           letter-spacing: 0.05em;
           color: var(--color-text-muted);
           margin-bottom: 0.5rem;
        }
        
        .suburbs {
           font-size: 0.9rem;
           color: var(--color-text-muted);
           margin-top: 0.5rem;
        }

        .form-card {
           background-color: var(--color-card-bg);
           padding: 2.5rem;
           border-radius: 12px;
           box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }

        .form-card h3 {
           text-align: center;
           margin-bottom: 2rem;
           color: white;
        }

        .dummy-form {
           display: flex;
           flex-direction: column;
           gap: 1rem;
        }

        .form-group {
           display: flex;
           gap: 1rem;
        }

        .form-input {
           background-color: rgba(255,255,255,0.05);
           border: 1px solid #444;
           padding: 1rem;
           border-radius: 6px;
           color: white;
           width: 100%;
           font-family: inherit;
        }

        .form-input:focus {
           outline: none;
           border-color: var(--color-primary-blue);
           background-color: rgba(255,255,255,0.1);
        }

        .full-width {
           width: 100%;
           margin-top: 1rem;
           display: block;
        }

        @media (max-width: 768px) {
           .grid-2-col-contact {
              grid-template-columns: 1fr;
           }
           
           .form-card {
              order: -1;
              margin-bottom: 2rem;
           }
        }
      `}</style>
        </div>
    );
};

export default Contact;
