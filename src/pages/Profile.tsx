import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import { User, Heart, Shield, Lock, LogOut, Save, Camera, AlertCircle } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();

  const [personalInfo, setPersonalInfo] = useState({
    name: 'Alex Miller',
    email: 'alex.miller@example.com',
    phone: '+1 (555) 987-6543',
    age: '42',
    gender: 'Male',
    bloodGroup: 'O+',
    allergies: 'Penicillin, Shellfish',
    emergencyContact: 'Michael Miller (+1 555-876-5432)',
    medicalConditions: 'Hypertension, Type 2 Diabetes, Mild Asthma'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Personal medical profile saved successfully!', 'success');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      showToast('Please enter your current and new password.', 'error');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }

    showToast('Password changed successfully!', 'success');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleLogout = () => {
    showToast('Logged out successfully.', 'info');
    navigate('/login');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1.5 text-left">
          <Breadcrumb items={[{ label: 'Profile' }]} />
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">
            Patient Profile
          </h1>
          <p className="text-xs md:text-sm text-slate-500">
            Manage your personal health record, emergency contacts, and security preferences.
          </p>
        </div>

        <Button onClick={handleLogout} variant="danger" size="sm" className="font-bold gap-2">
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar & Summary */}
        <Card className="lg:col-span-1 shadow-md flex flex-col items-center text-center p-6 gap-4">
          <div className="relative group">
            <Avatar name={personalInfo.name} size="xl" className="w-24 h-24 text-2xl shadow-md" />
            <button className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white shadow-md hover:bg-primary-hover transition-colors cursor-pointer">
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{personalInfo.name}</h2>
            <span className="text-xs font-semibold text-slate-400">{personalInfo.email}</span>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Badge variant="secondary" className="font-bold">
                Blood Group: {personalInfo.bloodGroup}
              </Badge>
              <Badge variant="neutral" className="font-bold">
                Age: {personalInfo.age}
              </Badge>
            </div>
          </div>

          <div className="w-full bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col gap-3 text-left mt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Heart className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Conditions: {personalInfo.medicalConditions}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Allergies: {personalInfo.allergies}</span>
            </div>
          </div>
        </Card>

        {/* Right 2 Columns: Edit Form & Change Password */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Personal Information Card */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                <span>Personal & Health Information</span>
              </CardTitle>
              <CardDescription>Update demographic details and emergency contacts</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSaveProfile} className="flex flex-col gap-4 text-left">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={personalInfo.name}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={personalInfo.email}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Phone Number"
                    value={personalInfo.phone}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                  />
                  <Input
                    label="Age"
                    type="number"
                    value={personalInfo.age}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, age: e.target.value })}
                  />
                  <Input
                    label="Gender"
                    value={personalInfo.gender}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, gender: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Blood Group"
                    value={personalInfo.bloodGroup}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, bloodGroup: e.target.value })}
                  />
                  <Input
                    label="Known Allergies"
                    value={personalInfo.allergies}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, allergies: e.target.value })}
                  />
                </div>

                <Input
                  label="Emergency Contact"
                  value={personalInfo.emergencyContact}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, emergencyContact: e.target.value })}
                />

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Medical Conditions
                  </label>
                  <textarea
                    rows={2}
                    value={personalInfo.medicalConditions}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, medicalConditions: e.target.value })}
                    className="px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" variant="primary" className="font-bold text-xs gap-2">
                    <Save className="w-4 h-4" />
                    <span>Save Profile</span>
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>

          {/* Password Change Card */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                <span>Security & Password</span>
              </CardTitle>
              <CardDescription>Change account password for MediMinder</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleChangePassword} className="flex flex-col gap-4 text-left">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="New Password"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" variant="outline" className="font-bold text-xs gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>Update Password</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

        </div>

      </div>

    </div>
  );
};
