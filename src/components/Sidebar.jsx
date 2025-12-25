import React from "react";
import {
  FiGrid,
  FiBriefcase,
  FiCalendar,
  FiBarChart2,
  FiHelpCircle,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <aside className="h-full overflow-hidden bg-gradient-to-b from-black to-neutral-900 text-white flex flex-col px-[20px] lg:px-[10px] py-6">
    {/*  className="px-[35px] h-screen bg-gradient-to-b from-black to-neutral-900 text-white flex flex-col py-6"> */}
      <div className="mb-8 mt-4 flex justify-start">
        <img
          src="/Imgs/image 59.png"
          alt="Logo"
          className=""
        />
      </div>

      {/* GENERAL */}
      <p className="text-[12px] uppercase mb-3 tracking-wider">
        General
      </p>
      <ul className="space-y-2 mb-6">
        <li className="flex items-center gap-3 px-3 py-2 rounded-md bg-[#1f1f1f] text-green">
          <FiGrid />
          <span>Dashboard</span>
        </li>
        <li className="sidebar-item">
          <FiBriefcase />
          <span>Jobs</span>
        </li>
        <li className="sidebar-item">
          <FiCalendar />
          <span>Calendar</span>
        </li>
        <li className="sidebar-item">
          <FiBarChart2 />
          <span>Analytics & Report</span>
        </li>
      </ul>

      {/* SUPPORT */}
      <p className="text-[12px] uppercase mb-3 tracking-wider">
        Support
      </p>
      <ul className="space-y-2 flex-1">
        <li className="sidebar-item">
          <FiHelpCircle />
          <span>Help</span>
        </li>
        <li className="sidebar-item">
          <FiSettings />
          <span>Settings</span>
        </li>
       <li className="sidebar-item">
           <FiLogOut />
          <span>Log out</span>
        </li>
      </ul>

      {/* Logout */}
      {/* <button className="flex items-center gap-3 px-3 py-2 rounded-md text-red-400 hover:bg-red-500/10 transition">
        <FiLogOut />
        <span>Log out</span>
      </button> */}
    </aside>
  );
};

export default Sidebar;
