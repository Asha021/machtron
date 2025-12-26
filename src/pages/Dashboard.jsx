// import React from 'react'

// const Dashboard = () => {
//   return (
//     <div>
//         h2
//     Dashboard Page
//     </div>
//   )
// }

// export default Dashboard
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
// import { ChevronDown } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { FaBorderStyle } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { FaClock } from "react-icons/fa";
import { FaRegBell } from "react-icons/fa";
import { RiArrowUpDownLine } from "react-icons/ri";
import { FaPencilAlt } from "react-icons/fa";
import { BarChart, Bar } from "recharts";
import React, { useState } from "react";
import DatePopup from "../components/DatePopup";
// import { breakdownData, breakdownEvents } from './data/dashboardData';
import { ChevronDown } from "lucide-react";

const data = [
  { day: "Sep 10", v: 10 },
  { day: "Sep 11", v: 25 },
  { day: "Sep 12", v: 12 },
  { day: "Sep 13", v: 35 },
  { day: "Sep 14", v: 18 },
  { day: "Sep 15", v: 8 },
  { day: "Sep 16", v: 120 },
  { day: "Sep 17", v: 30 },
];

const topCards = [
  { title: "Machines", value: "5-6" },
  { title: "jobs", value: "[8341]" },
  { title: "shifts", value: "A" },
  { title: "power reading", value: "toggle " },
  // {title: "Time & Date", value: "14 Nov, saturday" },
];

const cards = [
  { title: "MPM", value: "22" },
  { title: "RPM", value: "22" },
  { title: "TOTAL PRODUCTION", value: "22" },
];

const productionData = {
  target: 86.23,
  actual: 96.2,
  targetValue: "40Km",
  actualValue: "30Km",
};

const oeeData = [
  { name: "Availability", value: 77, color: "#db2777" }, //
  { name: "Performance", value: 77, color: "#f59e0b" }, //
  { name: "Quality", value: 77, color: "#fbbf24" },
];

const breakDownAna = [
  { title: "Available time", value: "420 min" },
  { title: "Running time", value: "360 min" },
  { title: "Down time", value: "60 min" },
];

const voltageData = [
  { name: "Other", value: 120 },
  { name: "Socials", value: 180 },
  { name: "Referrals", value: 50 },
  { name: "Ext. Links", value: 120 },
  { name: "Email", value: 170 },
  { name: "Direct", value: 100 },
];

const oeeCheckData = [{ value: 47, color: "#10b981" }]; //

export const breakdownData = {
  labels: [
    "Running Hrs",
    "Breakdown Hrs",
    "No Feed Hrs",
    "No Rm Hrs",
    "Change Over",
  ],
  datasets: [
    {
      data: [47002, 3151, 63555, 27528, 453], // Example values from the image
      backgroundColor: ["#10B981", "#F59E0B", "#EF4444", "#3B82F6", "#8B5CF6"], // Tailwind-inspired colors
      hoverBackgroundColor: [
        "#059669",
        "#D97706",
        "#DC2626",
        "#2563EB",
        "#6D28D9",
      ],
    },
  ],
};

const pieData = breakdownData.labels.map((label, i) => ({
  name: label,
  value: 13.02, // image me sab same dikh rahe hain
  color: breakdownData.datasets[0].backgroundColor[i],
}));

// const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
//   const RADIAN = Math.PI / 180;
//   const radius = innerRadius + (outerRadius - innerRadius) * 0.75;
//   const x = cx + radius * Math.cos(-midAngle * RADIAN);
//   const y = cy + radius * Math.sin(-midAngle * RADIAN);

//   return (
//     <text
//       x={x}
//       y={y}
//       fill="#000"
//       textAnchor="middle"
//       dominantBaseline="central"
//       fontSize="12"
//       fontWeight="600"
//     >
//       {value} Hrs
//     </text>
//   );
// };

export const breakdownEvents = [
  {
    "#": 1,
    Time: 47002,
    ChangeOver: 47002,
    Breakdown: 47002,
    NoFeedHr: 63555,
    NoRmHrs1: 3151,
    NoRmHrs2: 3151,
    NoRmHrs3: 3151,
    NoRmHrs4: 3151,
    NoRmHrs5: 3151,
  },
  {
    "#": 2,
    Time: 27528,
    ChangeOver: 27528,
    Breakdown: 27528,
    NoFeedHr: 41643,
    NoRmHrs1: 3151,
    NoRmHrs2: 3151,
    NoRmHrs3: 3151,
    NoRmHrs4: 3151,
    NoRmHrs5: 3151,
  },
  {
    "#": 3,
    Time: 6057,
    ChangeOver: 6057,
    Breakdown: 6057,
    NoFeedHr: 7744,
    NoRmHrs1: 3151,
    NoRmHrs2: 3151,
    NoRmHrs3: 3151,
    NoRmHrs4: 3151,
    NoRmHrs5: 3151,
  },
  {
    "#": 4,
    Time: 5716,
    ChangeOver: 5716,
    Breakdown: 5716,
    NoFeedHr: 7256,
   NoRmHrs1: 3151,
    NoRmHrs2: 3151,
    NoRmHrs3: 3151,
    NoRmHrs4: 3151,
    NoRmHrs5: 3151,
  },
  
];

const powserReading = [
  { title: "Voltage", value: "230" },
  { title: "Ampere", value: "230" },
  { title: "Power Factor", value: "230" },
  { title: "Hurtz", value: "230" },
  { title: "Kwh", value: "230" },
];

const DashboardCard = ({ title, children }) => (
  <div className="flex flex-col h-full">
    <h2 className="text-xl font-semibold mb-4 text-gray-200">{title}</h2>
    <div
      className="bg-black/80 backdrop-blur-md 
                    p-5 rounded-2xl shadow-lg 
                    text-white flex-1"
    >
      {children}
    </div>
  </div>
);

const DashboardCard2 = ({ title, children }) => (
  <div className="flex flex-col h-full">
    <h2 className="text-xl font-semibold mb-4 text-gray-200">{title}</h2>
    <div
      className=" backdrop-blur-md 
                    rounded-2xl shadow-lg 
                    text-white flex-1"
    >
      {children}
    </div>
  </div>
);

const ProgressBar = ({ label, value, target, color, displayValue }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-3xl font-semibold">{value}%</span>
      <span className="text-gray-400">{displayValue}</span>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-2.5">
      {/* Tailwind dynamic width style requires JIT compilation or manual configuration for exact percentage classes */}
      <div
        className="h-2.5 rounded-full"
        style={{ width: `${value}%`, backgroundColor: color }}
      />
    </div>
  </div>
);

const DoughnutChart = ({ data, percentage, title }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-24 h-24">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={[{ value: percentage }, { value: 100 - percentage }]}
            cx="50%"
            cy="50%"
            innerRadius={26}
            outerRadius={32}
            startAngle={90}
            endAngle={450}
            dataKey="value"
          >
            <Cell fill={data[0].color} />
            <Cell fill="#374151" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[11px] font-semibold text-white">
          {percentage}%
        </span>
      </div>
    </div>

    <p className="mt-1 text-[11px] text-gray-400 text-center">{title}</p>
  </div>
);

const DoughnutChart2 = ({ data, percentage, title }) => (
  <div className="flex flex-col items-center w-full">
    <div className="relative w-32 h-32">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={[{ value: percentage }, { value: 100 - percentage }]}
            cx="50%"
            cy="50%"
            innerRadius="62%"
            outerRadius="76%"
            startAngle={90}
            endAngle={450}
            dataKey="value"
          >
            <Cell fill={data[0].color} />
            <Cell fill="#374151" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Center Percentage */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-xl sm:text-2xl font-semibold text-white">
          {percentage}%
        </span>
      </div>
    </div>

    {title && <p className="mt-2 text-gray-400 text-sm">{title}</p>}
  </div>
);

const MiniCard = ({ title, value }) => (
  <div className="relative bg-white/5 backdrop-blur-md border rounded-lg py-2 w-full h-full overflow-hidden">
    {/* subtle diagonal gradient effect */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-white/10 opacity-30 pointer-events-none" />

    <div className="relative z-10">
      <div className="flex justify-center tracking-wider md:text-[22px] text-lg Lexend-bold mb-2 py-2 px-2 border-b text-white">
        {title}
        <ChevronDown size={17} className="ml-4" />
      </div>

      <div className="text-green md:text-[24px] tracking-wider Lexend-bold py-2 px-4 font-semibold text-lg text-center">
        {value} m/min
      </div>
    </div>
  </div>
);

const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  value,
}) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#000"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight="600"
    >
      {value} Hrs
    </text>
  );
};

const CenterLabel = () => (
  <g>
    {/* Background */}
    <rect
      x="35%"
      y="42%"
      width="30%"
      height="20%"
      rx="8"
      fill="white"
    />

    {/* Text */}
    <text
      x="50%"
      y="50%"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#000"
    >
      <tspan x="50%" dy="-4" fontSize="14" fontWeight="600">
        Total
      </tspan>
      <tspan x="50%" dy="18" fontSize="14" fontWeight="600">
        Breakdown
      </tspan>
    </text>
  </g>
);

const Dashboard = () => {

  const [popupOpen, setPopupOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startDate1, setStartDate1] = useState("");
  const [endDate1, setEndDate1] = useState("");

const openPopup = () => setPopupOpen(true);
const closePopup = () => setPopupOpen(false);

  return (
    // <div className=" space-y-6  min-h-screen px-0 lg:px-6 py-4">
    <div className="space-y-6  min-h-screen px-2 py-2 sm:px-4 sm:py-12">
      {/* top cards */}

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
        {/* LEFT: first 8 cards, 4 per row */}
        <div className="col-span-1 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {topCards.slice(0, 8).map((item, i) => (
            <div
              key={i}
              className="relative bg-white/5 backdrop-blur-md border rounded-lg p-2 w-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-white/10 opacity-30 pointer-events-none" />
              <div className="relative z-10">
                <div className="tracking-wider text-[12px] Lexend-semibold mb-1 px-2 text-white">
                  {item.title}
                </div>
                <div className="text-green text-[12px] tracking-wider Lexend-bold px-2 border-b border-white/20">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: last 4 cards stacked, same size, space around */}
        {/* <div className="col-span-1 lg:col-span-4 flex justify-start lg:justify-end">
          <div className="relative bg-white/5 backdrop-blur-md border rounded-lg p-2 w-[150px] h-[70px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-white/10 opacity-30 pointer-events-none" />
            <div className="relative z-10">
              <div className="tracking-wider text-[12px] Lexend-bold mb-1 px-2 text-white">
                Time & Date
              </div>
              <div className="text-green text-[12px] tracking-wider Lexend-bold px-2 border-b border-white/20">
                14 Nov, saturday
              </div>
            </div>
          </div>
        </div> */}
        <div
  onClick={openPopup}
  className="col-span-1 lg:col-span-4 flex justify-start lg:justify-end cursor-pointer overflow-hidden"
>
  <div className="relative bg-white/5 backdrop-blur-md border rounded-lg p-2 w-[150px] h-[70px] hover:bg-white/10 transition">
    <div className="tracking-wider text-[12px] text-white">
      Time & Date
    </div>
    <div className="text-green  text-[12px] border-b border-white/20">
      {startDate && endDate
        ? `${startDate} - ${endDate}`
        : "Select date"}
    </div>
  </div>
</div>
<DatePopup
  Openho={popupOpen}
  SelectstartDate={setStartDate}
  SelectendDate={setEndDate}
  closePopup={closePopup}
  selectedStartDate={startDate}
  selectedEndDate={endDate}
  handleDone={closePopup}
/>
      </div>

      {/* <div className="flex justify-start tracking-wider text-[24px] Lexend-bold mb-2 py-1 px-2text-white">
        {title}
     
      </div>

      <div className="text-green text-[24px] tracking-wider Lexend-bold py-1 px-2  border-b  font-semibold text-lg text-start">
        {value} m/min
      </div> */}
      {/* TOP STRIP */}
      <div className="">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 lg:gap-6 w-full">
          {cards.map((item, i) => (
            <MiniCard key={i} title={item.title} value={item.value} />
          ))}
        </div>
      </div>

      {/* CHART BOX */}
      {/* <div className="py-6 px-4 bg-white/10  border-gradient-to-br from-[#8D8D8D] via-[#5BC47B] to-[#5BC47B] rounded-xl">
      <div className=" border bg-black p-2">
        <div className="flex  justify-between items-center mb-4">
          <h3 className="text-white text-sm font-medium">MPM</h3>
          <button className="text-xs text-gray-300 border border-gradient-to-br from-[#8D8D8D] to-[#12211C] px-3 py-1 rounded">
            MPM
          </button>
        </div>

        <ResponsiveContainer width="100%" height="100%" className="text-white bg-black">
          <LineChart data={data}>
            <XAxis
              dataKey="day"
              stroke="#5BC47B"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="#5BC47B"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#8D8D8D",
                // border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="v"
              stroke="#5BC47B"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
        </div> */}

      <div
        className="py-6  border-gradient-to-br from-[#8D8D8D] via-[#5BC47B] to-[#5BC47B] border px-4 bg-white/10 rounded-xl"
        style={{ height: "300px" }}
      >
        <div className=" bg-black p-6 rounded-xl pb-16 h-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white text-sm font-medium">MPM</h3>
            <button className="text-xs text-gray-300 border px-3 py-1 rounded">
              MPM
            </button>
          </div>

          {/* <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
            
            >
              <XAxis
                dataKey="day"
                stroke="white"
                fontSize={14}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="white"
                fontSize={14}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{ background: "#8D8D8D", color: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="v"
                stroke="#5BC47B"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer> */}
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis
                dataKey="day"
                stroke="white"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="white"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{ background: "#8D8D8D", color: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="v"
                stroke="#5BC47B"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="py-6  px-0 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Production Analysis Card */}

          <DashboardCard2 title="Production Analysis">
            <div className="grid gap-4">
              {/* TARGET BOX */}
              <div
                className="bg-black/80 border border-pink-500/30 
                    rounded-xl p-4 flex flex-col justify-between"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-pink-400 font-medium">Target</h3>
                  <span className="text-white font-semibold">
                    {productionData.targetValue}
                  </span>
                </div>

                <ProgressBar value={productionData.target} color="#db2777" />
              </div>

              {/* ACTUAL BOX */}
              <div
                className="bg-black/80 border border-emerald-500/30 
                    rounded-xl p-4 flex flex-col justify-between"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-emerald-400 font-medium">Actual</h3>
                  <span className="text-white font-semibold">
                    {productionData.actualValue}
                  </span>
                </div>

                <ProgressBar value={productionData.actual} color="#10b981" />
              </div>
            </div>
          </DashboardCard2>

          {/* OEE Efficiency Card */}
          <DashboardCard title="OEE Efficiency">
            <div className="flex flex-col h-full justify-between">
              <h3 className="text-gray-400 text-center">OEE Check</h3>

              {/* Main chart */}
              <div className="flex justify-center">
                <DoughnutChart2
                  data={oeeCheckData}
                  percentage={oeeCheckData[0].value}
                />
              </div>

              {/* Sub charts */}
              <div className="grid grid-cols-3 justify-center gap-1">
                {oeeData.map((item) => (
                  <DoughnutChart
                    key={item.name}
                    data={[item]}
                    percentage={item.value}
                    title={item.name}
                  />
                ))}
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-200">
          Breakdown Analysis
        </h2>
        <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-10 w-full">
          {breakDownAna.map((item, i) => (
            <MiniCard key={i} title={item.title} value={item.value} />
          ))}
        </div>
      </div>

      <div className="text-white bg-[#181818] rounded-xl">
        {/* Top Section: Chart and Legend */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* CHART */}
            <div className="w-[260px] h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                {/* <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={130}
                    paddingAngle={2}
                    label={renderCustomLabel}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>

                
                  <CenterLabel />
                </PieChart> */}
                <PieChart>
  {/* Center white background */}
  <circle
    cx="50%"
    cy="50%"
    r={50}   // SAME as innerRadius
    fill="white"
  />

  <Pie
    data={pieData}
    dataKey="value"
    innerRadius={50}
    outerRadius={130}
    paddingAngle={2}
    label={renderCustomLabel}
    labelLine={false}
  >
    {pieData.map((entry, index) => (
      <Cell key={index} fill={entry.color} />
    ))}
  </Pie>

  {/* Center text */}
  <CenterLabel />
</PieChart>

              </ResponsiveContainer>
            </div>

            {/* LEGEND */}
            <ul className="space-y-4 text-sm">
              {pieData.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-400">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section: Data Table */}
        <div className="md:p-6 p-3">
          <h2 className="text-lg font-semibold pb-4 border-b">
            Breakdown Events
          </h2>

          <div className="md:overflow-x-hidden overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-4 text-sm">
              {/* HEADER */}
              <thead>
                <tr className="">
                  {Object.keys(breakdownEvents[0]).map((key, idx) => (
                    <th key={idx} className="px-2">
                      <div className="px-2 py-2 border border-white/10 rounded-xl text-center text-green font-medium">
                        {key}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {breakdownEvents.map((event, rowIdx) => (
                  <tr key={rowIdx}>
                    {Object.values(event).map((value, colIdx) => (
                      <td key={colIdx} className="px-2">
                        <div
                          className={`
              px-2 py-2 text-center border border-white/10 
                 rounded-xl
              ${rowIdx % 2 === 0 ? "bg-[#101010]" : "bg-[#181818]"}
           
            `}
                        >
                          {value.toLocaleString()}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 text-white">Power Reading</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6 w-full">
          {powserReading.map((item, i) => (
            <div
              key={i}
              className="relative bg-white/5 backdrop-blur-md border border-white/10 
                 rounded-xl p-4 min-h-[120px] overflow-hidden"
            >
              {/* subtle diagonal gradient */}
              <div
                className="absolute inset-0 bg-gradient-to-br 
                      from-white/20 via-transparent to-white/10 
                      opacity-30 pointer-events-none"
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                {/* Title */}
                <div
                  className="text-center tracking-wider text-[16px] sm:text-[18px] 
                        Lexend-semibold mb-2 pb-2 border-b border-white/10 text-white"
                >
                  {item.title}
                </div>

                {/* Value */}
                <div
                  className="text-green text-[18px] sm:text-[20px] lg:text-[22px] 
                        tracking-wider Lexend-bold font-semibold text-center"
                >
                  {item.value} <span className="text-sm opacity-70">m/min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-200">
          Power Reading
        </h2>
        <div className="flex gap-4 lg:gap-10 w-full">
          {powserReading.map((item, i) => (
            <MiniCard key={i} title={item.title} value={item.value} />
          ))}
        </div>
      </div> */}
      <div className="bg-[#151515] rounded-xl p-6 text-white w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg tarcking-wider font-semibold">Voltage</h2>

          <select className="bg-[#1f1f1f] text-sm px-3 py-1 rounded-md border">
            <option>Voltage</option>
          </select>
        </div>

        {/* Chart */}
        {/* <div className="h-[260px] text-white overflow-x-auto">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={voltageData}>
              <XAxis
                dataKey="name"
                tick={{ fill: "white", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "white", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "transparent" }}
                contentStyle={{
                  background: "#000",
                  border: "none",
                  borderRadius: "6px",
                  color: "#fff",
                }}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                fill="#d89c3a"
                barSize={26}
              />
            </BarChart>
          </ResponsiveContainer>
        </div> */}

        {/* 1. Parent div ki width full karein aur overflow hatayein agar scroll nahi chahiye */}
<div className="h-[260px] w-full text-white">
  <ResponsiveContainer width="100%" height="100%">
    <BarChart 
      data={voltageData} 
      margin={{ top: 0, right: 0, left: 0, bottom: 0 }} 
    >
      <XAxis
        dataKey="name"
        tick={{ fill: "white", fontSize: 10 }}
        axisLine={false}
        tickLine={false}
      />
           <YAxis
                tick={{ fill: "white", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
      
      <Tooltip
        cursor={{ fill: "rgba(255,255,255,0.1)" }}
        allowEscapeViewBox={{ x: false, y: true }}
        contentStyle={{
          background: "#000",
          border: "none",
          borderRadius: "6px",
          color: "#fff",
          fontSize: "12px",
        }}
      />
      <Bar
        dataKey="value"
        radius={[0,0,0,0]}
        fill="#d89c3a"
        maxBarSize={26} 
      />
    </BarChart>
  </ResponsiveContainer>
</div>


      </div>
    </div>
  );
};

export default Dashboard;
