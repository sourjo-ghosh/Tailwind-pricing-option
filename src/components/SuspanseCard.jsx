import React from "react";

const SuspanseCard = () => {
  return (
    <>
    <div className="flex justify-center flex-col items-center mt-20">
      <div className="flex w-[50%] flex-col gap-4">
        <div className="skeleton h-32 w-full"></div>
        <div className="skeleton h-4 w-28"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
      </div>
    </div>
    </>
  );
};

export default SuspanseCard;
