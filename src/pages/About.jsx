import React from 'react';
import TrustStrip from '../components/TrustStrip';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="about-page">
            <section className="section about-hero">
                <div className="container grid-2-col">
                    <div className="text-content">
                        <h1>About Lucid Electrical</h1>
                        <p className="lead-text">
                            Lucid Electrical is run by me, Liam.
                            <br />
                            I work with homeowners across Adelaide’s North East who want things done properly the first time, not patched up and revisited later.
                        </p>
                        <p>
                            If you live in an established home and want it upgraded safely, without stress or unexpected costs, you’re exactly who this service is built for.
                        </p>
                        <p>
                            I’ve seen too many rushed jobs and temporary fixes that never really solve the problem. Your home isn’t a training ground. When you book Lucid Electrical, you deal directly with the licensed electrician doing the work. No subcontractors. No unfamiliar faces. No repeating yourself.
                        </p>

                        <div className="about-aim">
                            <h3>My aim is simple.</h3>
                            <p>Leave your home safer, cleaner and working the way it should.</p>
                        </div>

                        <div className="definition-box">
                            <h3>Why "Lucid"?</h3>
                            <p className="definition"><em>lu·cid</em> (adjective)</p>
                            <p>Expressed clearly; easy to understand.</p>
                            <p>That’s how electrical work should be. Clear communication. Clear pricing. Clear outcomes. No grey areas. No surprises.</p>
                        </div>

                        <div className="about-cta">
                            <h3>Need something sorted?</h3>
                            <p>If you want straightforward advice and work done properly the first time, get in touch.</p>
                            <Link to="/contact" className="btn btn-primary">Contact Me</Link>
                        </div>
                    </div>

                    <div className="image-content">
                        <div className="placeholder-portrait">
                            <span>Liam's Portrait Placeholder</span>
                        </div>
                    </div>
                </div>
            </section>

            <TrustStrip />

            <style>{`
        .lead-text {
          font-size: 1.2rem;
          color: white;
          margin-bottom: 2rem;
        }

        .about-aim {
          border-left: 3px solid var(--color-primary-blue);
          padding-left: 1.5rem;
          margin: 2rem 0;
        }

        .about-aim h3 {
          margin-bottom: 0.5rem;
        }

        .definition-box {
          background-color: var(--color-card-bg);
          padding: 2rem;
          border-radius: 8px;
          margin-bottom: 2rem;
        }

        .definition {
          color: var(--color-primary-blue);
          font-family: monospace;
          margin-bottom: 0.5rem;
        }

        .placeholder-portrait {
           background-color: #222;
           width: 100%;
           height: 600px;
           border-radius: 8px;
           display: flex;
           align-items: center;
           justify-content: center;
           color: #555;
        }

        @media (max-width: 768px) {
          .placeholder-portrait {
            height: 400px;
            order: -1; /* Image on top on mobile if desired, or keep logic consistent */
          }
        }
      `}</style>
        </div>
    );
};

export default About;
