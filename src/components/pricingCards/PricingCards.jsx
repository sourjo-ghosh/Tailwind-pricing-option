import React from "react";
import Features from "./Features";
const PricingCards = ({ data }) => {
  return (
    <>
      <div className="w-11/12 mx-auto border-gray-500 bg-white rounded-2xl text-black p-15 space-y-4 flex flex-col">
        <p className="text-xl">
          <span>{data.name}</span> plan
        </p>
        <p className="text-7xl">
          {data.price} <span className="text-xl">Per month</span>
        </p>
        <button className="btn btn-wide bg-white text-black">
          Get started
        </button>
        <div className="border-t space-y-2">
          <p className="text-2xl">Features</p>
          <p className=" text-gray-400">{data.description}</p>
          <ol className="space-y-1">
            {data.features.map((feature, index) => (
              <Features key={index} feature={feature}></Features>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
};

export default PricingCards;
