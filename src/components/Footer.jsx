import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    // <footer className="border-t  border-white/20 sticky top-0 z-50 bottom-0">
    <footer className="  border-white/20 z-50 bottom-0 px-0 lg:px-6 py-6">
      
      {/* Main Footer Row */}
      <div className="max-w-7xl px-2 mx-auto  py-4 flex flex-col md:flex-row lg:items-center items-start justify-between">
        
        {/* Left: Logo + Text */}
        <div className="flex flex-col items-start gap-7 md:sapce-y-5  sapce-y-5">
          <img
            src="Imgs/image 59.png" // your logo path
            alt="Machktron Logo"
            className="h-[54px] w-auto"
          />
          <p className="text-sm max-w-xs text-gray-200">
            Transforming Tracking for Streamlined Operations and Informed Decision-Making.
          </p>
        </div>

       <div className="flex flex-col gap-4">
         {/* Center: Navigation Links */}
      <div className="flex flex-col md:flex-row gap-3 md:gap-6 text-sm mt-4 md:mt-0 text-white">
  <a href="#" className="hover:text-gray-100 transition-colors">Dashboard</a>
  <a href="#" className="hover:text-gray-100 transition-colors">Tracking</a>
  <a href="#" className="hover:text-gray-100 transition-colors">Audience</a>
  <a href="#" className="hover:text-gray-100 transition-colors">Calendar</a>
  <a href="#" className="hover:text-gray-100 transition-colors">Analytics & Reports</a>
</div>

        {/* Right: Social Icons */}
        <div className="flex md:justify-end jsutify-start item-end gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-100 rounded-full p-1.5 bg-green"><FaFacebookF /></a>
          <a href="#" className="hover:text-gray-100 rounded-full p-1.5 bg-green"><FaInstagram /></a>
          <a href="#" className="hover:text-gray-100 rounded-full p-1.5 bg-green"><FaTwitter /></a>
        </div>
       </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="border-t border-white/20 px-2 py-4 flex flex-col md:flex-row justify-between text-xs text-gray-300">
        <span>Privacy Policy</span>
        <span>© 2025 Machktron Technologies, Inc.</span>
        <span>Terms & Conditions</span>
      </div>

    </footer>
  );
};

export default Footer;
