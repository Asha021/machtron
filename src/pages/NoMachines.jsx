import React from "react";

const NoMachines = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-[28px] sm:text-[36px] lg:text-[48px] text-[#FFFFFF] leading-tight Lexend-semibold">
        Good Morning
      </h1>
      <p className="text-[16px] sm:text-[18px] lg:text-[24px] mt-1 leading-snug text-green Poppins-regular">
        Currently there is no machine added.
      </p>
    </div>
  );
};

export default NoMachines;
