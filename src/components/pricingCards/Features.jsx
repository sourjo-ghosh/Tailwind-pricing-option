import { CircleCheck } from 'lucide-react';
import React from 'react';

const Features = ({feature}) => {
    return (
        <>
            {
                <li className='flex gap-1'><CircleCheck></CircleCheck> {feature}</li>
            }
        </>
    );
};

export default Features;