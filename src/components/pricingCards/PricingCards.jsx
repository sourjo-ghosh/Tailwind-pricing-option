import React from "react";
import Features from "./Features";
const PricingCards = ({ data }) => {
  return (
    <>
      <div className="w-11/12 mx-auto bg-stone-400 rounded-2xl text-white p-15 space-y-4 flex flex-col">
        <p className="text-xl text-white">
          <span>{data.name}</span> plan
        </p>
        <p className="text-7xl text-white">
          {data.price} <span className="text-xl text-gray-300">Per month</span>
        </p>
        <button className="btn w-full bg-white text-gray-900">
          Get started
        </button>
        <div className="space-y-2">
          <p className="text-2xl">Features</p>
          <p className=" text-gray-200">{data.description}</p>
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
