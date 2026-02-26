import React, { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import KpiCard from '../components/KpiCard';
import { productionData, machineStatusData } from '../data/factoryData';
import { Activity, Clock, Percent, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [department, setDepartment] = useState('All');

  const filteredMachines = machineStatusData.filter((machine) => {
    if (department === 'All') return true;
    if (department === 'Assembly')
      return machine.name.includes('CNC') || machine.name.includes('Assembly');
    if (department === 'Processing')
      return machine.name.includes('Press') || machine.name.includes('Conveyor');
    return true;
  });

  const errorCount = machineStatusData.filter(
    (m) => m.status === 'Error'
  ).length;

  return (
    <div className="p-6 bg-gray-100 dark:bg-slate-900 h-full">

      {/* Filter Section */}
      <div className="mb-6 flex gap-4 items-center">
     <label htmlFor="department" className="font-semibold dark:text-white">
  Filter by Department:
</label>

<select
  id="department"
  name="department"
  className="p-2 border rounded bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-white cursor-pointer"
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
>
  <option value="All">All Departments</option>
  <option value="Assembly">Assembly</option>
  <option value="Processing">Processing</option>
</select>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard title="Production Rate" value="85" unit="u/min" color="bg-blue-100 dark:bg-blue-900" icon={<Activity />} />
        <KpiCard title="Downtime" value="12" unit="hrs" color="bg-red-100 dark:bg-red-900" icon={<Clock />} />
        <KpiCard title="Efficiency" value="94" unit="%" color="bg-green-100 dark:bg-green-900" icon={<Percent />} />
        <KpiCard title="Active Errors" value={errorCount} unit="alerts" color="bg-yellow-100 dark:bg-yellow-900" icon={<AlertTriangle />} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* Line Chart */}
       <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow min-w-0">
  <h3 className="text-lg font-semibold mb-4 dark:text-white">
    Production Trends
  </h3>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={productionData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="production" stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
</div>

        {/* Bar Chart */}
       <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow min-w-0">
  <h3 className="text-lg font-semibold mb-4 dark:text-white">
    Defects Analysis
  </h3>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={productionData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="defects" fill="#82ca9d" />
    </BarChart>
  </ResponsiveContainer>
</div>
      </div>

      {/* Machine Status Table */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">
          Machine Status
        </h3>
        <div className="bg-red-500 text-white p-10">
  TEST
</div>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b dark:border-slate-700 text-gray-600 dark:text-gray-400">
              <th className="pb-2">Machine Name</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Temperature</th>
            </tr>
          </thead>

          <tbody>
            {filteredMachines.map((machine) => (
              <tr
                key={machine.id}
                className="border-b dark:border-slate-700 dark:text-white"
              >
                <td className="py-2">{machine.name}</td>

                <td className="py-2">
                  <span
                    className={`px-2 py-1 rounded text-xs text-white ${
                      machine.status === 'Active'
                        ? 'bg-green-500'
                        : machine.status === 'Idle'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                  >
                    {machine.status}
                  </span>
                </td>

                <td className="py-2">{machine.temp}°C</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;