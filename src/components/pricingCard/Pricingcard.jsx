import React from 'react';
import PricingFeatures from './PricingFeatures';

const Pricingcard = ({pricing}) => {
    const {planName, price, description, features, currency,billingCycle} = pricing;
        return (
        <div className='border flex flex-col bg-amber-600 rounded-2xl gap-2 p-4 '>
           <div>

            <h1 className='text-6xl'>{planName}</h1>
            <h4 className='text-3xl '>{currency}:{price}/{billingCycle}</h4>
           </div>
           
           <div  className='bg-amber-400 p-3 rounded-2xl mt-5 flex-1 '>
              
             <p>{description}</p>
             {
                features.map((feature, index) => <PricingFeatures key={index} feature={feature} ></PricingFeatures>)
             }
           </div>
           <button className="btn w-full rounded-2xl hover:bg-green-400">Subscribe</button>
        </div>
    );
};

export default Pricingcard;