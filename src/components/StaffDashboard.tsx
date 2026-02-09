import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AutoCalling } from './staff/AutoCalling';
import { CallHistory } from './staff/CallHistory';
import { User } from '../App';

interface StaffDashboardProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function StaffDashboard({
  user,
  onLogout,
  darkMode,
  toggleDarkMode,
}: StaffDashboardProps) {
  const [activeTab, setActiveTab] = useState('calling');

  return (
    <div className="flex min-h-screen">
      <Sidebar role="staff" activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1">
        <Header user={user} onLogout={onLogout} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="p-6">
          {activeTab === 'calling' && <AutoCalling />}
          {activeTab === 'history' && <CallHistory />}
        </main>
      </div>
    </div>
  );
}
