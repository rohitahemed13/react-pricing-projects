import React from 'react';
import { use } from 'react';
import Pricingcard from '../pricingCard/Pricingcard';
const PricingOptins = ({PricingPromise}) => {
    const pricingData = use (PricingPromise);
    console.log(pricingData);
    return (
        <div>
             
                <h2 className='text-5xl '>Get our membership</h2>
        <div  className='grid  md:grid-cols-2 lg:grid-cols-3 gap-2  p-4 mt-10 '>
            {
                 pricingData.map(pricing => <Pricingcard key={pricing.id} pricing={pricing}></Pricingcard>)
            }
        </div>
        </div>
    );
};

export default PricingOptins;