import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Medicine, Caregiver, Notification, HistoryRecord, ChatMessage, DrugInteraction } from '../types';
import { initialMedicines, initialCaregivers, initialNotifications, initialHistory, drugInteractions, initialChatMessages } from '../data/mockData';

interface AppContextProps {
  medicines: Medicine[];
  caregivers: Caregiver[];
  notifications: Notification[];
  history: HistoryRecord[];
  chatMessages: ChatMessage[];
  theme: 'light' | 'dark';
  activeReminder: Medicine | null;
  settings: {
    language: string;
    notificationsEnabled: boolean;
    reminderSound: string;
    reminderFrequency: string;
    privacyMode: boolean;
  };
  addMedicine: (med: Omit<Medicine, 'id' | 'remainingTablets' | 'status'>) => void;
  updateMedicine: (med: Medicine) => void;
  deleteMedicine: (id: string) => void;
  takeDose: (id: string, time: string, status?: 'Taken' | 'Late') => void;
  skipDose: (id: string, time: string) => void;
  addCaregiver: (caregiver: Omit<Caregiver, 'id'>) => void;
  updateCaregiver: (caregiver: Caregiver) => void;
  deleteCaregiver: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  sendChatMessage: (text: string) => void;
  checkDrugInteraction: (med1: string, med2: string) => DrugInteraction | null;
  importScannedPrescription: (meds: Array<Partial<Medicine>>) => void;
  toggleTheme: () => void;
  updateSettings: (newSettings: Partial<AppContextProps['settings']>) => void;
  setActiveReminder: (med: Medicine | null) => void;
  triggerMockReminder: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);
  const [caregivers, setCaregivers] = useState<Caregiver[]>(initialCaregivers);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [history, setHistory] = useState<HistoryRecord[]>(initialHistory);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeReminder, setActiveReminder] = useState<Medicine | null>(null);
  const [settings, setSettings] = useState({
    language: 'English',
    notificationsEnabled: true,
    reminderSound: 'Chime',
    reminderFrequency: '5 minutes',
    privacyMode: false
  });

  // Apply dark mode class to body/html
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const addMedicine = (med: Omit<Medicine, 'id' | 'remainingTablets' | 'status'>) => {
    const newMed: Medicine = {
      ...med,
      id: `m_${Date.now()}`,
      remainingTablets: med.quantity,
      status: 'active'
    };
    setMedicines(prev => [newMed, ...prev]);

    // Add notification
    const newNotif: Notification = {
      id: `n_${Date.now()}`,
      type: 'reminder',
      title: 'New Medicine Scheduled',
      message: `${newMed.name} (${newMed.dosage}) has been added to your schedule.`,
      time: 'Just now',
      read: false,
      medicineId: newMed.id
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const updateMedicine = (updatedMed: Medicine) => {
    setMedicines(prev => prev.map(m => m.id === updatedMed.id ? updatedMed : m));
  };

  const deleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
    setHistory(prev => prev.filter(h => h.medicineId !== id));
  };

  const takeDose = (id: string, time: string, status: 'Taken' | 'Late' = 'Taken') => {
    const med = medicines.find(m => m.id === id);
    if (!med) return;

    // Deduct quantity
    setMedicines(prev => prev.map(m => {
      if (m.id === id) {
        const remaining = Math.max(0, m.remainingTablets - 1);
        
        // If stock is low, add a notification
        if (remaining <= 5 && m.remainingTablets > 5) {
          const lowStockNotif: Notification = {
            id: `n_stock_${Date.now()}`,
            type: 'low_stock',
            title: `Low Stock: ${m.name}`,
            message: `Only ${remaining} tablets left. Order refill soon.`,
            time: 'Just now',
            read: false,
            medicineId: m.id
          };
          setNotifications(prevNotif => [lowStockNotif, ...prevNotif]);
        }
        return { ...m, remainingTablets: remaining };
      }
      return m;
    }));

    // Add History
    const historyRecord: HistoryRecord = {
      id: `h_${Date.now()}`,
      medicineId: id,
      medicineName: med.name,
      date: new Date().toISOString().split('T')[0],
      time,
      status,
      dosage: med.dosage
    };
    setHistory(prev => [historyRecord, ...prev]);

    // Add confirmation notification
    const newNotif: Notification = {
      id: `n_${Date.now()}`,
      type: 'taken',
      title: `Dose Taken: ${med.name}`,
      message: `Confirmed taken at ${time}. Keep it up!`,
      time: 'Just now',
      read: false,
      medicineId: med.id
    };
    setNotifications(prev => [newNotif, ...prev]);
    setActiveReminder(null);
  };

  const skipDose = (id: string, time: string) => {
    const med = medicines.find(m => m.id === id);
    if (!med) return;

    // Add history
    const historyRecord: HistoryRecord = {
      id: `h_${Date.now()}`,
      medicineId: id,
      medicineName: med.name,
      date: new Date().toISOString().split('T')[0],
      time,
      status: 'Missed',
      dosage: med.dosage
    };
    setHistory(prev => [historyRecord, ...prev]);

    // Add notification
    const newNotif: Notification = {
      id: `n_${Date.now()}`,
      type: 'missed',
      title: `Dose Missed: ${med.name}`,
      message: `You marked your ${time} dose of ${med.name} as skipped.`,
      time: 'Just now',
      read: false,
      medicineId: med.id
    };
    setNotifications(prev => [newNotif, ...prev]);
    setActiveReminder(null);
  };

  const addCaregiver = (cg: Omit<Caregiver, 'id'>) => {
    const newCg: Caregiver = {
      ...cg,
      id: `c_${Date.now()}`
    };
    setCaregivers(prev => [...prev, newCg]);
  };

  const updateCaregiver = (updatedCg: Caregiver) => {
    setCaregivers(prev => prev.map(c => c.id === updatedCg.id ? updatedCg : c));
  };

  const deleteCaregiver = (id: string) => {
    setCaregivers(prev => prev.filter(c => c.id !== id));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `cmsg_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, userMsg]);

    // Simulate AI Health assistant reply after a delay
    setTimeout(() => {
      let aiResponseText = "I'm analyzing your request. It's always best to consult with your physician regarding changes to your medication schedule.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('hello') || lowerText.includes('hi')) {
        aiResponseText = "Hi there! I'm here to support your wellness journey. How can I help you check interactions, manage dosages, or understand your prescriptions today?";
      } else if (lowerText.includes('side effect') || lowerText.includes('lisinopril')) {
        aiResponseText = "Lisinopril is generally well tolerated, but a common side effect is a persistent dry cough. If you experience swelling of the face, lips, or throat, please seek immediate emergency care.";
      } else if (lowerText.includes('miss') || lowerText.includes('forgot')) {
        aiResponseText = "If you miss a dose, take it as soon as you remember, unless it's almost time for your next scheduled dose. Never take a double dose to catch up. I've sent a reminder warning to your notification center.";
      } else if (lowerText.includes('grapefruit')) {
        aiResponseText = "Grapefruit juice interacts with many statins (like Simvastatin or Atorvastatin) by blocking an enzyme that breaks down the drug. This raises drug levels in your blood, increasing the risk of muscle pain. It's best to avoid grapefruit juice altogether.";
      } else if (lowerText.includes('motivation') || lowerText.includes('streak') || lowerText.includes('score')) {
        aiResponseText = "Staying consistent is key! Your current adherence score is looking solid, and your caregiver Dr. Jenkins is notified of your progress. Keep up the 5-day streak; your body will thank you!";
      }

      const aiMsg: ChatMessage = {
        id: `cmsg_${Date.now() + 1}`,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const checkDrugInteraction = (med1: string, med2: string): DrugInteraction | null => {
    const match = drugInteractions.find(
      i => (i.med1.toLowerCase() === med1.toLowerCase() && i.med2.toLowerCase() === med2.toLowerCase()) ||
           (i.med1.toLowerCase() === med2.toLowerCase() && i.med2.toLowerCase() === med1.toLowerCase())
    );
    return match || null;
  };

  const importScannedPrescription = (meds: Array<Partial<Medicine>>) => {
    meds.forEach(med => {
      const fullMed: Medicine = {
        id: `m_ocr_${Date.now()}_${Math.random()}`,
        name: med.name || 'Unknown Medicine',
        dosage: med.dosage || '1 Tablet',
        quantity: med.quantity || 30,
        type: med.type || 'Tablet',
        frequency: med.frequency || 'Daily',
        reminderTimes: med.reminderTimes || ['09:00'],
        startDate: med.startDate || new Date().toISOString().split('T')[0],
        endDate: med.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        foodTiming: med.foodTiming || 'After Food',
        remainingTablets: med.quantity || 30,
        status: 'active',
        notes: med.notes || 'Imported via Prescription Scanner OCR.'
      };
      setMedicines(prev => [fullMed, ...prev]);
    });

    const scanNotif: Notification = {
      id: `n_scan_${Date.now()}`,
      type: 'suggestion',
      title: 'Prescription Scan Imported',
      message: `Successfully imported ${meds.length} medications from your scanned prescription.`,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [scanNotif, ...prev]);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const updateSettings = (newSettings: Partial<AppContextProps['settings']>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const triggerMockReminder = () => {
    // Pick a random active medicine to show on screen
    const active = medicines.filter(m => m.status === 'active');
    if (active.length > 0) {
      const randomMed = active[Math.floor(Math.random() * active.length)];
      setActiveReminder(randomMed);
    }
  };

  return (
    <AppContext.Provider value={{
      medicines,
      caregivers,
      notifications,
      history,
      chatMessages,
      theme,
      activeReminder,
      settings,
      addMedicine,
      updateMedicine,
      deleteMedicine,
      takeDose,
      skipDose,
      addCaregiver,
      updateCaregiver,
      deleteCaregiver,
      markNotificationRead,
      markAllNotificationsRead,
      sendChatMessage,
      checkDrugInteraction,
      importScannedPrescription,
      toggleTheme,
      updateSettings,
      setActiveReminder,
      triggerMockReminder
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
