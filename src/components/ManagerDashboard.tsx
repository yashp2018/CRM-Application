import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ManagerDashboardView } from './manager/ManagerDashboardView';
import { ExcelUpload } from './manager/ExcelUpload';
import { TaskAssignment } from './manager/TaskAssignment';
import { StaffMonitor } from './manager/StaffMonitor';
import { ManagerReports } from './manager/ManagerReports';
import { User } from '../App';

interface ManagerDashboardProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function ManagerDashboard({
  user,
  onLogout,
  darkMode,
  toggleDarkMode,
}: ManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar role="manager" activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1">
        <Header user={user} onLogout={onLogout} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="p-6">
          {activeTab === 'dashboard' && <ManagerDashboardView />}
          {activeTab === 'upload' && <ExcelUpload />}
          {activeTab === 'assign' && <TaskAssignment />}
          {activeTab === 'monitor' && <StaffMonitor />}
          {activeTab === 'reports' && <ManagerReports />}
        </main>
      </div>
    </div>
  );
}
