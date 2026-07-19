export type Medicine = {
  id: string;
  name: string;
  dosage: string;
  quantity: number;
  type: 'Tablet' | 'Capsule' | 'Injection' | 'Syrup' | 'Other';
  frequency: 'Daily' | 'Weekly' | 'Bi-daily' | 'As Needed';
  reminderTimes: string[];
  startDate: string;
  endDate: string;
  foodTiming: 'Before Food' | 'After Food' | 'With Food' | 'No Preference';
  notes?: string;
  remainingTablets: number;
  status: 'active' | 'inactive';
};

export type Caregiver = {
  id: string;
  name: string;
  relationship: 'Doctor' | 'Spouse' | 'Child' | 'Parent' | 'Sibling' | 'Friend';
  phone: string;
  email: string;
  notificationEnabled: boolean;
  emergencyContact: boolean;
};

export type Notification = {
  id: string;
  type: 'reminder' | 'taken' | 'missed' | 'low_stock' | 'warning' | 'suggestion';
  title: string;
  message: string;
  time: string;
  read: boolean;
  medicineId?: string;
};

export type HistoryRecord = {
  id: string;
  medicineId: string;
  medicineName: string;
  date: string;
  time: string;
  status: 'Taken' | 'Late' | 'Missed';
  dosage: string;
};

export type ChatMessage = {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
};

export type DrugInteraction = {
  med1: string;
  med2: string;
  severity: 'Safe' | 'Warning' | 'Danger';
  description: string;
  recommendation: string;
};
