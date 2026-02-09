import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AdminDashboardView } from './admin/AdminDashboardView';
import { UserManagement } from './admin/UserManagement';
import { AdminReports } from './admin/AdminReports';
import { AdminSettings } from './admin/AdminSettings';
import { User } from '../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function AdminDashboard({ user, onLogout, darkMode, toggleDarkMode }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar role="admin" activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1">
        <Header user={user} onLogout={onLogout} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="p-6">
          {activeTab === 'dashboard' && <AdminDashboardView />}
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'reports' && <AdminReports />}
          {activeTab === 'settings' && <AdminSettings />}
        </main>
      </div>
    </div>
  );
}
