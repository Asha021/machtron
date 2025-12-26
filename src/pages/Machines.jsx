import React from "react";
import { useNavigate } from "react-router-dom";

const machines = [
  { id: "12345", status: "Online", oe: "OE-", s: "S-1" },
  { id: "12345", status: "Offline", oe: "OE-", s: "S-1" },
  { id: "12345", status: "Online", oe: "OE-", s: "S-1" },
  { id: "12345", status: "Online", oe: "OE-", s: "S-1" },
  { id: "12345", status: "Online", oe: "OE-", s: "S-1" },
  { id: "12345", status: "Online", oe: "OE-", s: "S-1" },
];

const Machines = () => {

  const navigate = useNavigate()


  return (
    <div className="px-2 py-2 sm:px-4 sm:py-12 Lexend-semibold">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {machines.map((machine, index) => (
          <div
            key={index}
            onClick={()=>navigate(`/dashboard/${machine?.id}`)}
            // className="relative rounded-lg border border-white/10 backdrop-blur-md
            // p-3 text-white shadow-lg">
             className="relative rounded-lg border backdrop-blur-md
             p-3 text-white shadow-lg cursor-pointer">
            {/* status */}
            <div className="absolute top-3 left-4 flex items-center gap-2 text-[14px]">
              <span
                className={`h-2 w-2 rounded-full ${
                  machine.status === "Online"
                    ? "bg-[#96F678]"
                    : "bg-[#FF0606]"
                }`}
              ></span>
              <span
                className={` ${
                  machine.status === "Online"
                    ? "text-[#96F678]"
                    : "text-[#FF0606]"
                }`}
              >
                {machine.status}
              </span>
            </div>

            {/* Title */}
            <div className="text-center mt-4 text-[20px] text-green">
              <p>{machine.s}</p>
              <h2 className="tracking-wide">MACHINE</h2>
            </div>

            {/* <hr className="my-3 border-white/20" /> */}
            <hr className="my-3 border" />

            {/* details */}
            <div className="space-y-1 text-[20px]">
              <p>
                <span className=" text-[#FFFFFF]">Machine I’d- </span>
                <span className="text-green">{machine.id}</span>
              </p>
              <p>
                {/* <span className="font-semibold"></span> */}
                <span className="text-[#FFFFFF]">{machine.oe}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Machines;
