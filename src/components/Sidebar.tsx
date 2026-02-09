import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Upload,
  UserCheck,
  BarChart3,
  Phone,
} from 'lucide-react';
import { UserRole } from '../App';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ role, activeTab, onTabChange }: SidebarProps) {
  const adminTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const managerTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'Excel Upload', icon: Upload },
    { id: 'assign', label: 'Task Assignment', icon: UserCheck },
    { id: 'monitor', label: 'Staff Monitor', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  const staffTabs = [
    { id: 'calling', label: 'Auto Calling', icon: Phone },
    { id: 'history', label: 'Call History', icon: FileText },
  ];

  const tabs = role === 'admin' ? adminTabs : role === 'manager' ? managerTabs : staffTabs;

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Auto Caller</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{role} Portal</p>
          </div>
        </div>

        <nav className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
