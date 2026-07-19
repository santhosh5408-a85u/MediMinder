import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/ui/Avatar';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { showToast } from '../components/ui/Toast';
import {
  LayoutDashboard,
  Pill,
  Calendar,
  BarChart2,
  Bot,
  Activity,
  ScanLine,
  HeartHandshake,
  Bell,
  User,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Clock,
  Info
} from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
}

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    notifications,
    activeReminder,
    setActiveReminder,
    takeDose,
    skipDose,
    triggerMockReminder,
    theme,
    toggleTheme
  } = useApp();
  
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const sidebarItems: SidebarItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Medicines', path: '/medicines', icon: Pill },
    { name: 'History', path: '/history', icon: Calendar },
    { name: 'Analytics', path: '/analytics', icon: BarChart2 },
    { name: 'AI Assistant', path: '/assistant', icon: Bot },
    { name: 'Drug Checker', path: '/checker', icon: Activity },
    { name: 'Prescription Scanner', path: '/scanner', icon: ScanLine },
    { name: 'Caregiver', path: '/caregiver', icon: HeartHandshake },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings }
  ];

  const handleSnooze = () => {
    if (!activeReminder) return;
    showToast(`Reminder for ${activeReminder.name} snoozed for 5 minutes`, 'info');
    setActiveReminder(null);
  };

  const handleTaken = () => {
    if (!activeReminder) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    takeDose(activeReminder.id, nowTime, 'Taken');
    showToast(`Marked ${activeReminder.name} as taken!`, 'success');
  };

  const handleSkip = () => {
    if (!activeReminder) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    skipDose(activeReminder.id, nowTime);
    showToast(`Skipped dose of ${activeReminder.name}`, 'info');
  };

  const handleLogout = () => {
    showToast('Logged out successfully', 'info');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <Link to="/dashboard" className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
              M
            </div>
            <span className="font-extrabold tracking-tight text-slate-900 dark:text-white text-lg md:text-xl">
              MediMinder
            </span>
            <span className="hidden sm:inline px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 leading-none">
              AI Powered
            </span>
          </Link>
        </div>

        {/* Global Nav Actions */}
        <div className="flex items-center gap-2.5 md:gap-4">
          
          {/* Mock Trigger Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={triggerMockReminder}
            className="hidden sm:flex items-center gap-1.5 border-dashed border-primary text-primary hover:bg-primary/5 dark:hover:bg-primary/10 text-xs"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Simulate Reminder</span>
          </Button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            title="Toggle Theme"
          >
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m2.828 0l-.707-.707m12.728-12.728l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            )}
          </button>

          {/* Notifications Trigger */}
          <Link
            to="/notifications"
            className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4.5 h-4.5 bg-danger text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-pulse border border-white dark:border-slate-900 leading-none">
                {unreadCount}
              </span>
            )}
          </Link>

          {/* Profile link */}
          <Link to="/profile" className="flex items-center gap-2 hover:opacity-90">
            <Avatar name="Alex Miller" size="sm" />
            <span className="hidden md:inline text-xs font-semibold text-slate-700 dark:text-slate-300">
              Alex Miller
            </span>
          </Link>
        </div>
      </header>

      {/* Main Page Layout Wrapper */}
      <div className="flex-1 flex relative">
        
        {/* Left Desktop Sidebar */}
        <aside
          className={`hidden md:flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 shrink-0 sticky top-16 h-[calc(100vh-4rem)] z-30 ${
            sidebarCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          {/* Collapse toggle */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute -right-3 top-4 w-6 h-6 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center cursor-pointer shadow-xs"
          >
            {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
            {sidebarItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 group ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800'}`} />
                  {!sidebarCollapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Footer of Sidebar */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3.5 py-2.5 w-full rounded-lg text-sm font-semibold text-danger hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-150"
            >
              <LogOut className="w-4.5 h-4.5 shrink-0" />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* Mobile Flyout Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Sidebar content */}
            <div className="relative w-64 max-w-xs bg-white dark:bg-slate-900 h-full shadow-xl flex flex-col z-10 p-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-800 dark:text-white">Menu Navigation</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <nav className="flex-1 py-4 flex flex-col gap-1 overflow-y-auto">
                {sidebarItems.map(item => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 ${
                        isActive ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    triggerMockReminder();
                  }}
                  className="flex items-center justify-center gap-1.5 text-xs text-primary border-primary w-full"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Simulate Reminder</span>
                </Button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-danger hover:bg-rose-50"
                >
                  <LogOut className="w-4.5 h-4.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Page Content Container */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-24 md:pb-6 flex flex-col">
          <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col">
            {children}
          </div>
          
          {/* Footer */}
          <footer className="mt-8 border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-400 select-none">
            &copy; {new Date().getFullYear()} MediMinder AI Health Assistant. All rights reserved. &bull; Designed for Hackathon Demo.
          </footer>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 h-16 flex items-center justify-around px-2 md:hidden backdrop-blur-xs">
          {[
            { label: 'Home', path: '/dashboard', icon: LayoutDashboard },
            { label: 'Meds', path: '/medicines', icon: Pill },
            { label: 'AI', path: '/assistant', icon: Bot },
            { label: 'Scanner', path: '/scanner', icon: ScanLine },
            { label: 'Notifs', path: '/notifications', icon: Bell }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.path;
            return (
              <Link
                key={tab.label}
                to={tab.path}
                className={`flex flex-col items-center gap-1 text-[10px] font-bold ${
                  isActive ? 'text-primary' : 'text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>

      </div>

      {/* Global Reminder Dialog Popup */}
      <Modal
        isOpen={!!activeReminder}
        onClose={handleSnooze}
        title="⏰ Medication Reminder"
        size="sm"
      >
        {activeReminder && (
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 animate-bounce">
              <Pill className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{activeReminder.name}</h2>
              <p className="text-sm font-semibold text-slate-500 mt-1">Dosage: {activeReminder.dosage}</p>
            </div>

            <div className="w-full bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-left border border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Scheduled for: {activeReminder.reminderTimes[0] || '08:00 AM'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Info className="w-4 h-4 text-primary shrink-0" />
                <span>Instructions: {activeReminder.foodTiming}</span>
              </div>
              {activeReminder.notes && (
                <p className="text-xs text-slate-400 mt-1 pt-1.5 border-t border-slate-100 dark:border-slate-800 leading-normal">
                  Note: {activeReminder.notes}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full mt-2">
              <Button onClick={handleTaken} variant="primary" fullWidth className="py-2.5 font-bold">
                Mark as Taken
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button onClick={handleSnooze} variant="outline" className="font-semibold text-xs">
                  Snooze 5m
                </Button>
                <Button onClick={handleSkip} variant="ghost" className="text-rose-500 hover:bg-rose-50 text-xs font-semibold">
                  Skip Dose
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};
