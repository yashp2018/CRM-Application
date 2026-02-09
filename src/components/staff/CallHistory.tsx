import { Calendar, Phone, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface CallRecord {
  id: string;
  name: string;
  phone: string;
  status: 'connected' | 'not-connected' | 'rejected' | 'follow-up';
  date: string;
  time: string;
  attempt: number;
  duration?: string;
  notes?: string;
}

export function CallHistory() {
  const callRecords: CallRecord[] = [
    {
      id: '1',
      name: 'John Doe',
      phone: '+91 9876543210',
      status: 'connected',
      date: '2026-02-08',
      time: '10:45 AM',
      attempt: 1,
      duration: '4:32',
      notes: 'Interested in Honda City, wants to visit showroom',
    },
    {
      id: '2',
      name: 'Jane Smith',
      phone: '+91 9876543211',
      status: 'not-connected',
      date: '2026-02-08',
      time: '11:20 AM',
      attempt: 2,
      notes: 'No answer, will retry tomorrow',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      phone: '+91 9876543212',
      status: 'connected',
      date: '2026-02-08',
      time: '12:15 PM',
      attempt: 1,
      duration: '6:18',
      notes: 'Booked test drive for Hyundai i20',
    },
    {
      id: '4',
      name: 'Sarah Williams',
      phone: '+91 9876543213',
      status: 'rejected',
      date: '2026-02-08',
      time: '01:30 PM',
      attempt: 1,
      notes: 'Not interested at this time',
    },
    {
      id: '5',
      name: 'Tom Brown',
      phone: '+91 9876543214',
      status: 'follow-up',
      date: '2026-02-08',
      time: '02:45 PM',
      attempt: 1,
      duration: '3:45',
      notes: 'Asked to call back next week',
    },
    {
      id: '6',
      name: 'Alex Davis',
      phone: '+91 9876543215',
      status: 'connected',
      date: '2026-02-08',
      time: '03:20 PM',
      attempt: 3,
      duration: '5:12',
      notes: 'Finally connected on 3rd attempt, high interest',
    },
    {
      id: '7',
      name: 'Chris Wilson',
      phone: '+91 9876543216',
      status: 'not-connected',
      date: '2026-02-08',
      time: '04:00 PM',
      attempt: 1,
      notes: 'Phone switched off',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'not-connected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      case 'rejected':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400';
      case 'follow-up':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'not-connected':
        return <XCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      case 'follow-up':
        return <Clock className="w-4 h-4" />;
      default:
        return <Phone className="w-4 h-4" />;
    }
  };

  // Calculate stats
  const connected = callRecords.filter((r) => r.status === 'connected').length;
  const notConnected = callRecords.filter((r) => r.status === 'not-connected').length;
  const rejected = callRecords.filter((r) => r.status === 'rejected').length;
  const followUp = callRecords.filter((r) => r.status === 'follow-up').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Call History</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          View your call records and performance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {callRecords.length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Connected</span>
          </div>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{connected}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Missed</span>
          </div>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {notConnected + rejected}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Follow-up</span>
          </div>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{followUp}</p>
        </div>
      </div>

      {/* Call Records */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Today's Calls
          </h3>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {callRecords.map((record) => (
            <div
              key={record.id}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{record.name}</h4>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {getStatusIcon(record.status)}
                      {record.status.replace('-', ' ')}
                    </span>
                    {record.attempt > 1 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                        Attempt #{record.attempt}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{record.phone}</p>
                </div>
                <div className="text-right text-sm text-gray-600 dark:text-gray-400">
                  <p>{record.time}</p>
                  {record.duration && (
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Duration: {record.duration}
                    </p>
                  )}
                </div>
              </div>
              {record.notes && (
                <div className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                  <p className="text-sm text-gray-700 dark:text-gray-300">{record.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Today's Performance Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm opacity-90 mb-1">Success Rate</p>
            <p className="text-2xl font-bold">
              {((connected / callRecords.length) * 100).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Avg. Call Duration</p>
            <p className="text-2xl font-bold">4:52</p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Peak Hour</p>
            <p className="text-2xl font-bold">3 PM</p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Total Talk Time</p>
            <p className="text-2xl font-bold">33:47</p>
          </div>
        </div>
      </div>
    </div>
  );
}
