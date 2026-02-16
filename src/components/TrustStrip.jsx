import React from 'react';
import { ShieldCheck, DollarSign, Star } from 'lucide-react';

const TrustStrip = () => {
    return (
        <div className="container">
            <div className="trust-strip">
                <div className="trust-item">
                    <ShieldCheck size={20} color="#6482ad" />
                    <span>Electrical Licence: PGE 330738</span>
                </div>
                <div className="trust-item">
                    <DollarSign size={20} color="#6482ad" />
                    <span>Fixed Upfront Pricing, No Surprises</span>
                </div>
                <div className="trust-item">
                    <Star size={20} color="#6482ad" fill="#6482ad" />
                    <span>5 Star Rated on Google</span>
                </div>
            </div>
        </div>
    );
};

export default TrustStrip;
