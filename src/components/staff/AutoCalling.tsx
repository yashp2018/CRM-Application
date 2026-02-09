import { useState, useEffect } from 'react';
import { Play, Pause, Phone, PhoneOff, Clock, Coffee, CheckCircle2 } from 'lucide-react';

interface CallData {
  id: string;
  name: string;
  phone: string;
  carModel: string;
  city: string;
  address: string;
  attempt: number;
}

export function AutoCalling() {
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [workSeconds, setWorkSeconds] = useState(0);
  const [breakSeconds, setBreakSeconds] = useState(0);
  const [currentCall, setCurrentCall] = useState<CallData | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Mock call queue
  const callQueue: CallData[] = [
    {
      id: '1',
      name: 'John Doe',
      phone: '+91 9876543210',
      carModel: 'Honda City',
      city: 'Mumbai',
      address: '123 Main Street, Andheri West',
      attempt: 1,
    },
    {
      id: '2',
      name: 'Jane Smith',
      phone: '+91 9876543211',
      carModel: 'Maruti Swift',
      city: 'Delhi',
      address: '456 Park Avenue, Connaught Place',
      attempt: 1,
    },
    {
      id: '3',
      name: 'Mike Johnson',
      phone: '+91 9876543212',
      carModel: 'Hyundai i20',
      city: 'Bangalore',
      address: '789 Lake Road, Koramangala',
      attempt: 2,
    },
  ];

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (isOnBreak) {
        setBreakSeconds((s) => s + 1);
      } else {
        setWorkSeconds((s) => s + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isOnBreak]);

  // Auto-start first call
  useEffect(() => {
    if (!currentCall && callQueue.length > 0) {
      setTimeout(() => {
        setCurrentCall(callQueue[0]);
        setIsCallActive(true);
      }, 2000);
    }
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleBreakToggle = () => {
    setIsOnBreak(!isOnBreak);
  };

  const handleCallConnected = () => {
    setShowForm(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForm(false);
    setIsCallActive(false);
    // Simulate moving to next call
    setTimeout(() => {
      const nextIndex = callQueue.findIndex((c) => c.id === currentCall?.id) + 1;
      if (nextIndex < callQueue.length) {
        setCurrentCall(callQueue[nextIndex]);
        setIsCallActive(true);
      } else {
        setCurrentCall(null);
      }
    }, 1000);
  };

  const handleNotConnected = () => {
    setShowForm(false);
    setIsCallActive(false);
    setTimeout(() => {
      const nextIndex = callQueue.findIndex((c) => c.id === currentCall?.id) + 1;
      if (nextIndex < callQueue.length) {
        setCurrentCall(callQueue[nextIndex]);
        setIsCallActive(true);
      } else {
        setCurrentCall(null);
      }
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Timers Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Work Timer */}
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-90">Work Timer</p>
                <p className="text-xs opacity-75">Active time today</p>
              </div>
            </div>
            {!isOnBreak && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs">Active</span>
              </div>
            )}
          </div>
          <p className="text-4xl font-bold">{formatTime(workSeconds)}</p>
        </div>

        {/* Break Timer */}
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Coffee className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-90">Break Timer</p>
                <p className="text-xs opacity-75">Break time today</p>
              </div>
            </div>
            {isOnBreak && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-xs">On Break</span>
              </div>
            )}
          </div>
          <p className="text-4xl font-bold">{formatTime(breakSeconds)}</p>
        </div>

        {/* Break Toggle */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col justify-center">
          <label className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              {isOnBreak ? (
                <Play className="w-6 h-6 text-green-600 dark:text-green-400" />
              ) : (
                <Pause className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              )}
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {isOnBreak ? 'Resume Work' : 'Take Break'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Toggle work/break mode
                </p>
              </div>
            </div>
            <div className="relative inline-flex items-center">
              <input
                type="checkbox"
                checked={isOnBreak}
                onChange={handleBreakToggle}
                className="sr-only peer"
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-orange-500"></div>
            </div>
          </label>
        </div>
      </div>

      {/* Calling Interface */}
      {!isOnBreak ? (
        <>
          {currentCall && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Call Status Header */}
              <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      {isCallActive ? (
                        <Phone className="w-8 h-8 animate-pulse" />
                      ) : (
                        <PhoneOff className="w-8 h-8" />
                      )}
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{currentCall.name}</p>
                      <p className="text-lg opacity-90">{currentCall.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-lg">
                      <span className="text-sm font-medium">
                        Attempt #{currentCall.attempt}
                      </span>
                    </div>
                  </div>
                </div>
                {isCallActive && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm">Calling in progress...</span>
                  </div>
                )}
              </div>

              {/* Call Information */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Car Model</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {currentCall.carModel}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">City</p>
                    <p className="font-medium text-gray-900 dark:text-white">{currentCall.city}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Address</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {currentCall.address}
                    </p>
                  </div>
                </div>

                {/* Call Action Buttons */}
                {!showForm && isCallActive && (
                  <div className="flex gap-4">
                    <button
                      onClick={handleCallConnected}
                      className="flex-1 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Call Connected
                    </button>
                    <button
                      onClick={handleNotConnected}
                      className="flex-1 py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <PhoneOff className="w-5 h-5" />
                      Not Connected
                    </button>
                  </div>
                )}

                {/* Dynamic Form */}
                {showForm && (
                  <form onSubmit={handleSubmitForm} className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Call Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Call Status
                        </label>
                        <select
                          required
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="">Select status...</option>
                          <option value="connected">Connected</option>
                          <option value="connected-2">2nd Time Connected</option>
                          <option value="connected-3">3rd Time Connected</option>
                          <option value="not-connected">Not Connected</option>
                          <option value="rejected">Rejected</option>
                          <option value="follow-up">Follow-up Required</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Customer Interest Level
                        </label>
                        <select
                          required
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="">Select level...</option>
                          <option value="high">High Interest</option>
                          <option value="medium">Medium Interest</option>
                          <option value="low">Low Interest</option>
                          <option value="none">Not Interested</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Customer Response
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Enter customer feedback..."
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Remarks
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Additional notes..."
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      ></textarea>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                      >
                        Submit & Next Call
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          {!currentCall && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                All Calls Completed!
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Great job! You've completed all assigned calls for today.
              </p>
            </div>
          )}

          {/* Today's Progress */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Today's Progress
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">48</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Calls</p>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">35</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Connected</p>
              </div>
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">8</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Not Connected</p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">72.9%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
          <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Coffee className="w-10 h-10 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            You're on a break
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Take your time to relax. Toggle the switch when you're ready to resume.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <span className="text-orange-600 dark:text-orange-400 font-medium">
              Break Time: {formatTime(breakSeconds)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
