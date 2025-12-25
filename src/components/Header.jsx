import React from "react";
import { CiCalendar, CiBellOn } from "react-icons/ci";
// import { FiMenu } from "react-icons/fi";
import { useLocation } from "react-router-dom";

const Header = ({ toggleSidebar}) => {
  const location = useLocation();
  const noGreetingPages = ["/no-machines"];
  const showGreeting = !noGreetingPages.includes(location.pathname);

  return (
    // <header className="h-[100px] sticky top-0 z-50">
   <header className="lg:h-[100px] h-[70px] z-50">
 <div className="h-full flex items-center justify-between px-4">

  {/* LEFT (hamburger - only sm/md) */}
  <div className="flex items-center lg:hidden">
    <button className="transition text-white" onClick={toggleSidebar}>
      {/* <FiMenu size={20} /> */}
    </button>
  </div>

  {/* CENTER (Good Morning - only lg+) */}
  <div className="hidden lg:flex flex-col leading-normal text-white min-w-[200px]">
    {showGreeting && (
      <>
        <h1 className="text-[34px] font-bold">Good Morning</h1>
        <p className="text-[16px] font-light text-[#D1E7DD]">
          Here’s an overview of today’s activity
        </p>
      </>
    )}
  </div>

  {/* RIGHT (icons - always end) */}
  <div className="flex items-center gap-4">
    <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">
      <CiCalendar size={20} />
    </button>

    <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 relative flex items-center justify-center text-white">
      <CiBellOn size={20} />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[6px] flex items-center justify-center text-white">
        12
      </span>
    </button>

    <img
      src="https://tse3.mm.bing.net/th/id/OIP.Sko8CQSOZhYy3u_kQB6J3QHaHa?pid=Api&P=0&h=180"
      alt="profile"
      className="w-8 h-8 rounded-full"
    />
  </div>
</div>

</header>

  );
};

export default Header;
