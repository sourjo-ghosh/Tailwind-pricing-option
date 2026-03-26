import React, { use } from 'react';
import PricingCards from './pricingCards/PricingCards';

const PricingOption = ({PricingPromise}) => {
    const PricingData = use(PricingPromise)
    return (
        <>
        <div className='mt-5 grid gap-4 grid-cols-1 md:grid-cols-3'>
        {
            PricingData.map(data => <PricingCards key={data.id} data={data}></PricingCards>)
        }
        </div>
        </>
    );
};

export default PricingOption;