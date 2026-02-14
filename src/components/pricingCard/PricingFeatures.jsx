import { Circle, CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeatures = ({feature}) => {
    console.log(feature);
    return (
        <div className='mt-2 gap-2 '>
            
            <p className='flex mt-2 '><CircleCheckBig></CircleCheckBig>{feature}</p>
        
        </div>
    );
};

export default PricingFeatures;