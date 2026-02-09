import { useState } from 'react';

export function ManagerReports() {
  const [selectedReport, setSelectedReport] = useState('');

  const reportTypes = [
    { value: 'connected', label: 'Connected Calls' },
    { value: 'connected-2', label: '2nd Time Connected' },
    { value: 'connected-3', label: '3rd Time Connected' },
    { value: 'rejected', label: 'Rejected Calls' },
    { value: 'notConnected', label: 'Not Connected' },
    { value: 'followUp', label: 'Follow-up Required' },
  ];

  const reportData: { [key: string]: any[] } = {
    connected: [
      { id: '1', name: 'John Doe', phone: '+91 9876543210', staff: 'Jane Staff', date: '2026-02-08 10:45', attempt: 1 },
      { id: '2', name: 'Jane Smith', phone: '+91 9876543211', staff: 'Mike Staff', date: '2026-02-08 11:20', attempt: 1 },
      { id: '3', name: 'Mike Johnson', phone: '+91 9876543212', staff: 'Tom Staff', date: '2026-02-08 12:15', attempt: 1 },
    ],
    'connected-2': [
      { id: '1', name: 'Sarah Williams', phone: '+91 9876543213', staff: 'Sarah Staff', date: '2026-02-08 14:30', attempt: 2 },
      { id: '2', name: 'Tom Brown', phone: '+91 9876543214', staff: 'Jane Staff', date: '2026-02-08 15:10', attempt: 2 },
    ],
    'connected-3': [
      { id: '1', name: 'Alex Davis', phone: '+91 9876543215', staff: 'Mike Staff', date: '2026-02-08 16:00', attempt: 3 },
    ],
    rejected: [
      { id: '1', name: 'Chris Wilson', phone: '+91 9876543216', staff: 'Tom Staff', date: '2026-02-08 11:00', reason: 'Not interested' },
      { id: '2', name: 'Pat Taylor', phone: '+91 9876543217', staff: 'Jane Staff', date: '2026-02-08 13:30', reason: 'Wrong number' },
      { id: '3', name: 'Sam Anderson', phone: '+91 9876543218', staff: 'Mike Staff', date: '2026-02-08 14:45', reason: 'Busy' },
    ],
    notConnected: [
      { id: '1', name: 'Jordan Lee', phone: '+91 9876543219', staff: 'Sarah Staff', date: '2026-02-08 10:00', attempts: 2 },
      { id: '2', name: 'Casey Martinez', phone: '+91 9876543220', staff: 'Tom Staff', date: '2026-02-08 12:30', attempts: 2 },
      { id: '3', name: 'Morgan Garcia', phone: '+91 9876543221', staff: 'Jane Staff', date: '2026-02-08 15:00', attempts: 1 },
    ],
    followUp: [
      { id: '1', name: 'Riley Rodriguez', phone: '+91 9876543222', staff: 'Mike Staff', date: '2026-02-08 11:30', nextDate: '2026-02-09' },
      { id: '2', name: 'Avery Hernandez', phone: '+91 9876543223', staff: 'Sarah Staff', date: '2026-02-08 13:00', nextDate: '2026-02-10' },
    ],
  };

  const currentData = selectedReport ? reportData[selectedReport] || [] : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          View detailed call reports by status
        </p>
      </div>

      {/* Report Selection */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Select Report Type
        </label>
        <select
          value={selectedReport}
          onChange={(e) => setSelectedReport(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="">Choose a report...</option>
          {reportTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Report Data */}
      {selectedReport && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {reportTypes.find((t) => t.value === selectedReport)?.label}
            </h3>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {currentData.length} records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Phone
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Staff
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Date/Time
                  </th>
                  {selectedReport.includes('connected') && (
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Attempt
                    </th>
                  )}
                  {selectedReport === 'rejected' && (
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Reason
                    </th>
                  )}
                  {selectedReport === 'notConnected' && (
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Attempts
                    </th>
                  )}
                  {selectedReport === 'followUp' && (
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Next Follow-up
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {currentData.map((row) => (
                  <tr
                    key={row.id}
                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                  >
                    <td className="py-4 px-4 text-gray-900 dark:text-white">{row.name}</td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white">{row.phone}</td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white">{row.staff}</td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white">{row.date}</td>
                    {selectedReport.includes('connected') && (
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            row.attempt === 1
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                              : row.attempt === 2
                              ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                              : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
                          }`}
                        >
                          {row.attempt}st Attempt
                        </span>
                      </td>
                    )}
                    {selectedReport === 'rejected' && (
                      <td className="py-4 px-4 text-gray-900 dark:text-white">{row.reason}</td>
                    )}
                    {selectedReport === 'notConnected' && (
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
                          {row.attempts} attempts
                        </span>
                      </td>
                    )}
                    {selectedReport === 'followUp' && (
                      <td className="py-4 px-4 text-gray-900 dark:text-white">{row.nextDate}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!selectedReport && (
        <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Select a report type to view data
          </p>
        </div>
      )}
    </div>
  );
}
