import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ToastContainer } from './components/ui/Toast';

// Auth & Public Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { NotFound } from './pages/NotFound';

// Dashboard App Pages
import { Dashboard } from './pages/Dashboard';
import { Medicines } from './pages/Medicines';
import { AddMedicine } from './pages/AddMedicine';
import { History } from './pages/History';
import { Analytics } from './pages/Analytics';
import { AIAssistant } from './pages/AIAssistant';
import { DrugChecker } from './pages/DrugChecker';
import { PrescriptionScanner } from './pages/PrescriptionScanner';
import { CaregiverPage } from './pages/Caregiver';
import { NotificationsPage } from './pages/Notifications';
import { ProfilePage } from './pages/Profile';
import { SettingsPage } from './pages/Settings';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Dashboard App Pages wrapped in Layout */}
          <Route
            path="/dashboard"
            element={
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            }
          />
          <Route
            path="/medicines"
            element={
              <DashboardLayout>
                <Medicines />
              </DashboardLayout>
            }
          />
          <Route
            path="/medicines/add"
            element={
              <DashboardLayout>
                <AddMedicine />
              </DashboardLayout>
            }
          />
          <Route
            path="/history"
            element={
              <DashboardLayout>
                <History />
              </DashboardLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <DashboardLayout>
                <Analytics />
              </DashboardLayout>
            }
          />
          <Route
            path="/assistant"
            element={
              <DashboardLayout>
                <AIAssistant />
              </DashboardLayout>
            }
          />
          <Route
            path="/checker"
            element={
              <DashboardLayout>
                <DrugChecker />
              </DashboardLayout>
            }
          />
          <Route
            path="/scanner"
            element={
              <DashboardLayout>
                <PrescriptionScanner />
              </DashboardLayout>
            }
          />
          <Route
            path="/caregiver"
            element={
              <DashboardLayout>
                <CaregiverPage />
              </DashboardLayout>
            }
          />
          <Route
            path="/notifications"
            element={
              <DashboardLayout>
                <NotificationsPage />
              </DashboardLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <DashboardLayout>
                <ProfilePage />
              </DashboardLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <DashboardLayout>
                <SettingsPage />
              </DashboardLayout>
            }
          />

          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Global Toast Notification Container */}
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
