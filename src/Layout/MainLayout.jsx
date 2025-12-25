// const MainLayout = ({ children }) => {
//   return (
//    <div
//       className="flex-1 min-h-screen w-full bg-fixed bg-no-repeat bg-center bg-cover"
//       style={{ backgroundImage: "url('/Imgs/bg.png')" }}
//     >

//       {/* Overlay (optional, warna text unreadable hoga) */}
//       <div className="min-h-screen ">
//         {children}
//       </div>
//     </div>
//   );
// };

// export default MainLayout;

import Header from "../components/Header";
import Footer from "../components/Footer";

import React, { useState} from "react";

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
// final udated
  return (
    <div
    className="flex-1 px-4 w-full bg-fixed bg-no-repeat bg-center bg-cover "
      style={{ backgroundImage: "url('/Imgs/bg.png')" }}
    >
      {/* <Header /> */}
      <Header toggleSidebar={toggleSidebar} />
      <div className="min-h-full">{children}</div>

      {/* <div className="min-h-screen">{children}</div> */}
      <Footer />
    </div>
  );
};

export default MainLayout;
