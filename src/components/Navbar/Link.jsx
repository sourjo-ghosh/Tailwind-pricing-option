import React from 'react';

const Link = ({route}) => {
    return (
        <li className="bg-gray-300 px-3 py-1 rounded-xl">
            <a href={route.path}>
                {route.name}
            </a>
        </li>
    );
};

export default Link;