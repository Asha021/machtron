// import React from 'react';
// import MainLayout from '../Layout/MainLayout';
// import Sidebar from '../components/Sidebar';
// import Footer from '../components/Footer';
// import Header from '../components/Header';

// const Home = () => {
//   return (
//     <div className="flex h-screen">
//     <Sidebar />
//       <MainLayout>

//         <Header />
//         <div className="p-6 text-gray-800">
//           <h1 className="text-3xl font-bold mb-4">Welcome to the Home Page</h1>
//           <p>This is the main content area.</p>
//         </div>
//       </MainLayout>
//        <Footer />
//       {/* Main content can go here */}

//     </div>
//   );
// };

// export default Home;
// import Header from "../components/Header";
// import Footer from "../components/Footer";

// import Sidebar from "../components/Sidebar";
// import MainLayout from "../Layout/MainLayout";
// import { Outlet } from "react-router-dom";

// const Home = () => {
//   return (
//     <div className="flex h-screen">
//       <aside className="w-64 h-screen bg-black text-white fixed">
//         <Sidebar />
//       </aside>

//       <div className="flex-1 md:ml-64">
//         <MainLayout>
//           <Outlet />
//         </MainLayout>
//       </div>
//     </div>
//   );
// };

// export default Home;
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import MainLayout from "../Layout/MainLayout";

const Home = () => {
  
  const [open, setOpen] = useState(false);


  return (
    <div className="flex h-screen overflow-hidden">
    {/* //   <div className="flex min-h-screen">  */}
    
      {/* Sidebar */}
      {/* <div className="overflow-hidden"> */}
      <aside
        className={`
          fixed inset-y-0  left-0 z-40 w-64 bg-black text-white
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:relative
        `}
      >
        <Sidebar />
      </aside>
   {/* </div> */}

      {/* Overlay for sm + md */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main */}
      {/* <div className="flex-1 relative"> */}
     <div className="flex-1  h-full overflow-y-auto relative">

        {/* Hamburger (SM + MD only) */}
        <button
          onClick={() => setOpen(!open)}
          className={`absolute top-4 justify-around ${open ? "right-8" : "left-4"}  z-50 text-white text-2xl lg:hidden`}>
          {open ? <FiX  size={30}/> : <FiMenu />}
        </button>
        <MainLayout>
          <Outlet />
        </MainLayout>
      </div>
    </div>
  );
};

export default Home;
