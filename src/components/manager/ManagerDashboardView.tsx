import { FileSpreadsheet, Users, PhoneCall, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function ManagerDashboardView() {
  const stats = [
    {
      label: 'Assigned Excel Sheets',
      value: '12',
      icon: FileSpreadsheet,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Staff',
      value: '18',
      icon: Users,
      color: 'bg-green-500',
    },
    {
      label: 'Calls Today',
      value: '856',
      icon: PhoneCall,
      color: 'bg-indigo-500',
    },
    {
      label: 'Avg Call Duration',
      value: '4:32',
      icon: Clock,
      color: 'bg-purple-500',
    },
  ];

  const callTrendData = [
    { hour: '9AM', calls: 45, connected: 32 },
    { hour: '10AM', calls: 68, connected: 48 },
    { hour: '11AM', calls: 82, connected: 59 },
    { hour: '12PM', calls: 56, connected: 38 },
    { hour: '1PM', calls: 44, connected: 30 },
    { hour: '2PM', calls: 75, connected: 54 },
    { hour: '3PM', calls: 92, connected: 66 },
    { hour: '4PM', calls: 88, connected: 62 },
  ];

  const staffWorkload = [
    { name: 'Jane Staff', assigned: 150, completed: 120, pending: 30 },
    { name: 'Mike Staff', assigned: 145, completed: 115, pending: 30 },
    { name: 'Tom Staff', assigned: 140, completed: 110, pending: 30 },
    { name: 'Sarah Staff', assigned: 135, completed: 105, pending: 30 },
  ];

  const recentActivity = [
    { staff: 'Jane Staff', action: 'Completed Excel Sheet: Leads_Mumbai', time: '5 min ago', status: 'success' },
    { staff: 'Mike Staff', action: 'Started calling: Leads_Delhi', time: '12 min ago', status: 'active' },
    { staff: 'Tom Staff', action: 'Break time started', time: '18 min ago', status: 'break' },
    { staff: 'Sarah Staff', action: 'Rejected call marked', time: '22 min ago', status: 'warning' },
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
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Today's Call Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={callTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="hour" stroke="#6b7280" />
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
              <Line
                type="monotone"
                dataKey="calls"
                stroke="#6366f1"
                strokeWidth={2}
                name="Total Calls"
              />
              <Line
                type="monotone"
                dataKey="connected"
                stroke="#10b981"
                strokeWidth={2}
                name="Connected"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Staff Workload */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Staff Workload
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={staffWorkload}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="name" stroke="#6b7280" />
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
              <Bar dataKey="completed" fill="#10b981" name="Completed" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.status === 'success'
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : activity.status === 'active'
                      ? 'bg-blue-100 dark:bg-blue-900/30'
                      : activity.status === 'break'
                      ? 'bg-yellow-100 dark:bg-yellow-900/30'
                      : 'bg-orange-100 dark:bg-orange-900/30'
                  }`}
                >
                  {activity.status === 'success' ? (
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        activity.status === 'success'
                          ? 'text-green-600 dark:text-green-400'
                          : ''
                      }`}
                    />
                  ) : activity.status === 'warning' ? (
                    <XCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  ) : (
                    <Clock
                      className={`w-5 h-5 ${
                        activity.status === 'active'
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-yellow-600 dark:text-yellow-400'
                      }`}
                    />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{activity.staff}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{activity.action}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
