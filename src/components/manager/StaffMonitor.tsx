import { Activity, Coffee, PhoneOff, Clock, Phone } from 'lucide-react';

interface StaffStatus {
  id: string;
  name: string;
  status: 'active' | 'break' | 'offline';
  currentCall?: string;
  callsToday: number;
  connected: number;
  workTime: string;
  breakTime: string;
}

export function StaffMonitor() {
  const staffList: StaffStatus[] = [
    {
      id: '1',
      name: 'Jane Staff',
      status: 'active',
      currentCall: '+91 9876543210',
      callsToday: 48,
      connected: 35,
      workTime: '4h 32m',
      breakTime: '25m',
    },
    {
      id: '2',
      name: 'Mike Staff',
      status: 'active',
      currentCall: '+91 9876543211',
      callsToday: 45,
      connected: 32,
      workTime: '4h 28m',
      breakTime: '22m',
    },
    {
      id: '3',
      name: 'Tom Staff',
      status: 'break',
      callsToday: 42,
      connected: 30,
      workTime: '4h 15m',
      breakTime: '35m',
    },
    {
      id: '4',
      name: 'Sarah Staff',
      status: 'active',
      currentCall: '+91 9876543213',
      callsToday: 40,
      connected: 28,
      workTime: '4h 10m',
      breakTime: '20m',
    },
    {
      id: '5',
      name: 'Alex Staff',
      status: 'offline',
      callsToday: 38,
      connected: 27,
      workTime: '3h 55m',
      breakTime: '30m',
    },
  ];

  const activeStaff = staffList.filter((s) => s.status === 'active').length;
  const onBreak = staffList.filter((s) => s.status === 'break').length;
  const offline = staffList.filter((s) => s.status === 'offline').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Staff Monitor</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Real-time monitoring of staff activities
        </p>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeStaff}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
              <Coffee className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{onBreak}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">On Break</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <PhoneOff className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{offline}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Offline</p>
            </div>
          </div>
        </div>
      </div>

      {/* Staff List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Staff Member
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Current Call
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Calls Today
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Connected
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Success Rate
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Work Time
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Break Time
                </th>
              </tr>
            </thead>
            <tbody>
              {staffList.map((staff) => {
                const successRate = ((staff.connected / staff.callsToday) * 100).toFixed(1);
                return (
                  <tr
                    key={staff.id}
                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                            {staff.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {staff.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            staff.status === 'active'
                              ? 'bg-green-500'
                              : staff.status === 'break'
                              ? 'bg-yellow-500'
                              : 'bg-gray-400'
                          }`}
                        ></div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium capitalize ${
                            staff.status === 'active'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                              : staff.status === 'break'
                              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                          }`}
                        >
                          {staff.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {staff.currentCall ? (
                        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                          <Phone className="w-4 h-4 animate-pulse" />
                          <span className="text-sm">{staff.currentCall}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-right text-gray-900 dark:text-white">
                      {staff.callsToday}
                    </td>
                    <td className="py-4 px-4 text-right text-green-600 dark:text-green-400">
                      {staff.connected}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400">
                        {successRate}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-gray-900 dark:text-white">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {staff.workTime}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-gray-600 dark:text-gray-400">
                        <Coffee className="w-4 h-4" />
                        {staff.breakTime}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Activity Feed */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Live Activity Feed
        </h3>
        <div className="space-y-3">
          {[
            { staff: 'Jane Staff', action: 'Call connected', time: 'Just now', type: 'success' },
            { staff: 'Mike Staff', action: 'Call rejected', time: '2 min ago', type: 'warning' },
            { staff: 'Tom Staff', action: 'Break started', time: '5 min ago', type: 'info' },
            { staff: 'Sarah Staff', action: 'Form submitted', time: '8 min ago', type: 'success' },
            { staff: 'Alex Staff', action: 'Logged out', time: '12 min ago', type: 'neutral' },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    activity.type === 'success'
                      ? 'bg-green-500'
                      : activity.type === 'warning'
                      ? 'bg-orange-500'
                      : activity.type === 'info'
                      ? 'bg-blue-500'
                      : 'bg-gray-400'
                  }`}
                ></div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.staff}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{activity.action}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
