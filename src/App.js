
import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Machines from "./pages/Machines";
import NoMachines from './pages/NoMachines';

function App() {
  return (
    <Routes>
      {/* LAYOUT ROUTE */}
      <Route path="/" element={<Home />}>
        {/* DEFAULT PAGE */}
        <Route index element={<Machines />} />
        <Route path="/dashboard/:id" element={<Dashboard/>} />
        <Route path="/no-machines" element={<NoMachines/>} />
      </Route>
    </Routes>
  );
}

export default App;
