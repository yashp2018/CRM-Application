import { useState } from 'react';
import { Filter, UserCheck, MapPin, Car, Hash } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  status: 'active' | 'break' | 'offline';
  assigned: number;
  completed: number;
}

export function TaskAssignment() {
  const [selectedSheet, setSelectedSheet] = useState('');
  const [filterColumn, setFilterColumn] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<string[]>([]);

  const sheets = [
    { id: '1', name: 'car_leads_mumbai.xlsx', records: 150 },
    { id: '2', name: 'insurance_leads.xlsx', records: 230 },
    { id: '3', name: 'follow_up_calls.xlsx', records: 85 },
  ];

  const staffMembers: StaffMember[] = [
    { id: '1', name: 'Jane Staff', status: 'active', assigned: 120, completed: 95 },
    { id: '2', name: 'Mike Staff', status: 'active', assigned: 115, completed: 88 },
    { id: '3', name: 'Tom Staff', status: 'break', assigned: 110, completed: 82 },
    { id: '4', name: 'Sarah Staff', status: 'active', assigned: 105, completed: 80 },
    { id: '5', name: 'Alex Staff', status: 'offline', assigned: 100, completed: 75 },
  ];

  const filterColumns = [
    { value: 'city', label: 'City', icon: MapPin },
    { value: 'carModel', label: 'Car Model', icon: Car },
    { value: 'areaCode', label: 'Area Code', icon: Hash },
  ];

  const toggleStaff = (staffId: string) => {
    setSelectedStaff((prev) =>
      prev.includes(staffId) ? prev.filter((id) => id !== staffId) : [...prev, staffId]
    );
  };

  const handleAssign = () => {
    if (!selectedSheet || !filterColumn || !filterValue || selectedStaff.length === 0) {
      alert('Please fill all fields and select at least one staff member');
      return;
    }
    alert(
      `Assigned filtered data (${filterColumn}: ${filterValue}) to ${selectedStaff.length} staff member(s)`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Task Assignment</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Assign filtered Excel data to staff members
        </p>
      </div>

      {/* Assignment Configuration */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Smart Assignment
        </h3>

        <div className="space-y-6">
          {/* Select Excel Sheet */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Excel Sheet
            </label>
            <select
              value={selectedSheet}
              onChange={(e) => setSelectedSheet(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Choose a sheet...</option>
              {sheets.map((sheet) => (
                <option key={sheet.id} value={sheet.id}>
                  {sheet.name} ({sheet.records} records)
                </option>
              ))}
            </select>
          </div>

          {/* Filter Configuration */}
          {selectedSheet && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Filter By Column
                </label>
                <select
                  value={filterColumn}
                  onChange={(e) => setFilterColumn(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select column...</option>
                  {filterColumns.map((col) => (
                    <option key={col.value} value={col.value}>
                      {col.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Filter Value
                </label>
                <input
                  type="text"
                  value={filterValue}
                  onChange={(e) => setFilterValue(e.target.value)}
                  placeholder={
                    filterColumn === 'city'
                      ? 'e.g., Mumbai'
                      : filterColumn === 'carModel'
                      ? 'e.g., Honda City'
                      : filterColumn === 'areaCode'
                      ? 'e.g., 400001'
                      : 'Enter value...'
                  }
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          )}

          {/* Preview filtered count */}
          {selectedSheet && filterColumn && filterValue && (
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
              <p className="text-sm text-indigo-900 dark:text-indigo-300">
                <strong>Estimated records:</strong> 45 leads matching "{filterValue}" in{' '}
                {filterColumns.find((c) => c.value === filterColumn)?.label}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Staff Selection */}
      {selectedSheet && filterColumn && filterValue && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <UserCheck className="w-5 h-5" />
            Select Staff Members
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {staffMembers.map((staff) => (
              <button
                key={staff.id}
                onClick={() => toggleStaff(staff.id)}
                disabled={staff.status === 'offline'}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedStaff.includes(staff.id)
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30'
                    : staff.status === 'offline'
                    ? 'border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700/30 opacity-50 cursor-not-allowed'
                    : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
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
                    <span className="font-medium text-gray-900 dark:text-white">
                      {staff.name}
                    </span>
                  </div>
                  {selectedStaff.includes(staff.id) && (
                    <UserCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  )}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between">
                    <span>Assigned:</span>
                    <span className="font-medium">{staff.assigned}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed:</span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      {staff.completed}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending:</span>
                    <span className="font-medium text-orange-600 dark:text-orange-400">
                      {staff.assigned - staff.completed}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Assignment Summary */}
          {selectedStaff.length > 0 && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-sm text-green-900 dark:text-green-300">
                <strong>{selectedStaff.length}</strong> staff member(s) selected. Each will receive
                approximately <strong>{Math.floor(45 / selectedStaff.length)}</strong> leads.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      {selectedSheet && filterColumn && filterValue && selectedStaff.length > 0 && (
        <div className="flex justify-end gap-3">
          <button
            onClick={() => {
              setSelectedSheet('');
              setFilterColumn('');
              setFilterValue('');
              setSelectedStaff([]);
            }}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={handleAssign}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
          >
            Assign Tasks
          </button>
        </div>
      )}

      {/* Auto Assignment Logic Info */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Auto Retry Logic
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">1</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              If call not connected → Auto retry after 30 minutes
            </p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
            <div className="w-6 h-6 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400">2</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              If still not connected → Retry next day at 10 AM
            </p>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
            <div className="w-6 h-6 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-red-600 dark:text-red-400">3</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              After 3 attempts → Mark as "Unable to Contact" and move to follow-up queue
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
