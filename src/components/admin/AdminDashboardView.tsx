import { Phone, PhoneCall, PhoneMissed, Users } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function AdminDashboardView() {
  const stats = [
    {
      label: 'Total Calls Today',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: Phone,
      color: 'bg-blue-500',
    },
    {
      label: 'Connected Calls',
      value: '1,923',
      change: '+8.3%',
      trend: 'up',
      icon: PhoneCall,
      color: 'bg-green-500',
    },
    {
      label: 'Not Connected',
      value: '924',
      change: '-5.2%',
      trend: 'down',
      icon: PhoneMissed,
      color: 'bg-red-500',
    },
    {
      label: 'Active Staff',
      value: '48',
      change: '+2',
      trend: 'up',
      icon: Users,
      color: 'bg-indigo-500',
    },
  ];

  const callsData = [
    { day: 'Mon', connected: 320, notConnected: 140, rejected: 80 },
    { day: 'Tue', connected: 380, notConnected: 160, rejected: 90 },
    { day: 'Wed', connected: 420, notConnected: 130, rejected: 70 },
    { day: 'Thu', connected: 390, notConnected: 150, rejected: 85 },
    { day: 'Fri', connected: 450, notConnected: 120, rejected: 65 },
    { day: 'Sat', connected: 410, notConnected: 145, rejected: 75 },
    { day: 'Sun', connected: 380, notConnected: 155, rejected: 80 },
  ];

  const performanceData = [
    { name: 'Connected', value: 1923, color: '#10b981' },
    { name: 'Not Connected', value: 924, color: '#ef4444' },
    { name: 'Rejected', value: 450, color: '#f59e0b' },
    { name: 'Follow-up', value: 280, color: '#3b82f6' },
  ];

  const staffPerformance = [
    { name: 'Team Alpha', calls: 450, connected: 320, rate: 71 },
    { name: 'Team Beta', calls: 420, connected: 295, rate: 70 },
    { name: 'Team Gamma', calls: 380, connected: 260, rate: 68 },
    { name: 'Team Delta', calls: 390, connected: 270, rate: 69 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Weekly Calls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Call Overview
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={callsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar dataKey="connected" fill="#10b981" name="Connected" radius={[4, 4, 0, 0]} />
              <Bar dataKey="notConnected" fill="#ef4444" name="Not Connected" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rejected" fill="#f59e0b" name="Rejected" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Call Status */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Call Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={performanceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {performanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Staff Performance Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Manager-wise Performance
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Team Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Calls
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Connected
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Success Rate
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody>
              {staffPerformance.map((team, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {team.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-900 dark:text-white">{team.calls}</td>
                  <td className="py-4 px-4 text-gray-900 dark:text-white">{team.connected}</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                      {team.rate}%
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${team.rate}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
