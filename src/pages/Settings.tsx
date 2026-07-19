import React from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import { Moon, Sun, Bell, Volume2, Shield, Globe, HelpCircle, MessageSquare, Info } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, settings, updateSettings } = useApp();

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Settings' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">
          App Settings
        </h1>
        <p className="text-xs md:text-sm text-slate-500">
          Customize notification sounds, app themes, privacy mode, and language options.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Theme & Display */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-primary" />
              <span>Appearance & Theme</span>
            </CardTitle>
            <CardDescription>Customize dark mode and UI appearance</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-5 text-left">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800 dark:text-white text-sm">Dark Mode</span>
                  <span className="text-xs text-slate-400">Reduce eye strain in low-light environments</span>
                </div>
              </div>
              <button
                onClick={() => {
                  toggleTheme();
                  showToast(`Switched to ${theme === 'light' ? 'Dark' : 'Light'} Mode`, 'info');
                }}
                className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${
                  theme === 'dark' ? 'bg-primary' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-primary" />
                <span>Interface Language</span>
              </label>
              <Select
                value={settings.language}
                onChange={(e) => {
                  updateSettings({ language: e.target.value });
                  showToast(`Language updated to ${e.target.value}`, 'info');
                }}
                options={[
                  { value: 'English', label: 'English (US)' },
                  { value: 'Spanish', label: 'Español' },
                  { value: 'French', label: 'Français' },
                  { value: 'German', label: 'Deutsch' },
                  { value: 'Hindi', label: 'हिन्दी' }
                ]}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications & Sounds */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <span>Reminders & Audio</span>
            </CardTitle>
            <CardDescription>Adjust sound effects and snooze timers</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4 text-left">
            
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 dark:text-white text-sm">Push Notifications</span>
                <span className="text-xs text-slate-400">Receive popup alerts for upcoming doses</span>
              </div>
              <button
                onClick={() => {
                  updateSettings({ notificationsEnabled: !settings.notificationsEnabled });
                  showToast(`Notifications ${!settings.notificationsEnabled ? 'Enabled' : 'Disabled'}`, 'info');
                }}
                className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.notificationsEnabled ? 'bg-secondary' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5 text-primary" />
                  <span>Reminder Sound</span>
                </label>
                <Select
                  value={settings.reminderSound}
                  onChange={(e) => updateSettings({ reminderSound: e.target.value })}
                  options={[
                    { value: 'Chime', label: 'Gentle Chime' },
                    { value: 'Bell', label: 'Classic Bell' },
                    { value: 'Digital Pulse', label: 'Digital Pulse' },
                    { value: 'Silent', label: 'Mute / Silent' }
                  ]}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Default Snooze Interval
                </label>
                <Select
                  value={settings.reminderFrequency}
                  onChange={(e) => updateSettings({ reminderFrequency: e.target.value })}
                  options={[
                    { value: '5 minutes', label: '5 Minutes' },
                    { value: '10 minutes', label: '10 Minutes' },
                    { value: '15 minutes', label: '15 Minutes' }
                  ]}
                />
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>Privacy Controls</span>
            </CardTitle>
            <CardDescription>Protect sensitive prescription data</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 dark:text-white text-sm">Discreet Screen Mode</span>
                <span className="text-xs text-slate-400">Blur drug dosages on public displays</span>
              </div>
              <button
                onClick={() => {
                  updateSettings({ privacyMode: !settings.privacyMode });
                  showToast(`Discreet Mode ${!settings.privacyMode ? 'Enabled' : 'Disabled'}`, 'info');
                }}
                className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${
                  settings.privacyMode ? 'bg-primary' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.privacyMode ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* About & Support */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              <span>About & Help</span>
            </CardTitle>
            <CardDescription>System version and feedback</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-3 text-left text-xs">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-600 dark:text-slate-400">MediMinder Version</span>
              <span className="font-extrabold text-primary">v2.4.0 (Hackathon Edition)</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-600 dark:text-slate-400">AI Medical Engine</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Gemini Clinical v3.5</span>
            </div>

            <div className="flex gap-2 mt-2">
              <Button
                onClick={() => showToast('Opening help documentation...', 'info')}
                variant="outline"
                size="sm"
                className="w-full font-bold text-xs gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Help Center</span>
              </Button>

              <Button
                onClick={() => showToast('Feedback popup triggered!', 'success')}
                variant="outline"
                size="sm"
                className="w-full font-bold text-xs gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Send Feedback</span>
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
