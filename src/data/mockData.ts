import type { Medicine, Caregiver, Notification, HistoryRecord, DrugInteraction, ChatMessage } from '../types';

// Helper to get past dates
const getPastDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

export const initialMedicines: Medicine[] = [
  {
    id: 'm1',
    name: 'Lisinopril',
    dosage: '10mg',
    quantity: 60,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['08:00'],
    startDate: getPastDate(20),
    endDate: getPastDate(-40),
    foodTiming: 'Before Food',
    notes: 'For blood pressure control. Do not skip.',
    remainingTablets: 40,
    status: 'active'
  },
  {
    id: 'm2',
    name: 'Metformin',
    dosage: '500mg',
    quantity: 90,
    type: 'Tablet',
    frequency: 'Bi-daily',
    reminderTimes: ['08:30', '20:30'],
    startDate: getPastDate(15),
    endDate: getPastDate(-75),
    foodTiming: 'With Food',
    notes: 'Take with morning and evening meals for diabetes control.',
    remainingTablets: 58,
    status: 'active'
  },
  {
    id: 'm3',
    name: 'Atorvastatin',
    dosage: '20mg',
    quantity: 30,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['21:00'],
    startDate: getPastDate(30),
    endDate: getPastDate(-30),
    foodTiming: 'After Food',
    notes: 'Cholesterol medication. Best taken in the evening.',
    remainingTablets: 12,
    status: 'active'
  },
  {
    id: 'm4',
    name: 'Amoxicillin',
    dosage: '500mg',
    quantity: 30,
    type: 'Capsule',
    frequency: 'Daily',
    reminderTimes: ['12:00'],
    startDate: getPastDate(5),
    endDate: getPastDate(-2),
    foodTiming: 'After Food',
    notes: 'Antibiotic cycle. Finish the entire course.',
    remainingTablets: 23,
    status: 'active'
  },
  {
    id: 'm5',
    name: 'Aspirin',
    dosage: '81mg',
    quantity: 100,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['09:00'],
    startDate: getPastDate(50),
    endDate: getPastDate(-150),
    foodTiming: 'After Food',
    notes: 'Blood thinner. Take daily for heart health.',
    remainingTablets: 49,
    status: 'active'
  },
  {
    id: 'm6',
    name: 'Ibuprofen',
    dosage: '400mg',
    quantity: 20,
    type: 'Tablet',
    frequency: 'As Needed',
    reminderTimes: ['14:00'],
    startDate: getPastDate(10),
    endDate: getPastDate(-10),
    foodTiming: 'With Food',
    notes: 'Take only when experiencing joint pain.',
    remainingTablets: 8,
    status: 'active'
  },
  {
    id: 'm7',
    name: 'Albuterol',
    dosage: '2 Inhalations',
    quantity: 200,
    type: 'Other',
    frequency: 'As Needed',
    reminderTimes: ['07:00', '19:00'],
    startDate: getPastDate(60),
    endDate: getPastDate(-120),
    foodTiming: 'No Preference',
    notes: 'Asthma inhaler. Carry during outdoor activities.',
    remainingTablets: 154,
    status: 'active'
  },
  {
    id: 'm8',
    name: 'Vitamin D3',
    dosage: '2000 IU',
    quantity: 60,
    type: 'Capsule',
    frequency: 'Daily',
    reminderTimes: ['08:00'],
    startDate: getPastDate(45),
    endDate: getPastDate(-45),
    foodTiming: 'With Food',
    notes: 'Supports bone and immune health.',
    remainingTablets: 15,
    status: 'active'
  },
  {
    id: 'm9',
    name: 'Levothyroxine',
    dosage: '75mcg',
    quantity: 90,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['06:30'],
    startDate: getPastDate(60),
    endDate: getPastDate(-30),
    foodTiming: 'Before Food',
    notes: 'Take first thing in the morning on an empty stomach with water. Wait 30 mins before breakfast.',
    remainingTablets: 30,
    status: 'active'
  },
  {
    id: 'm10',
    name: 'Gabapentin',
    dosage: '300mg',
    quantity: 90,
    type: 'Capsule',
    frequency: 'Bi-daily',
    reminderTimes: ['09:00', '21:00'],
    startDate: getPastDate(25),
    endDate: getPastDate(-65),
    foodTiming: 'No Preference',
    notes: 'For nerve pain management.',
    remainingTablets: 40,
    status: 'active'
  },
  {
    id: 'm11',
    name: 'Omeprazole',
    dosage: '20mg',
    quantity: 30,
    type: 'Capsule',
    frequency: 'Daily',
    reminderTimes: ['07:00'],
    startDate: getPastDate(12),
    endDate: getPastDate(-18),
    foodTiming: 'Before Food',
    notes: 'Acid reflux medication. Take 30 mins before first meal.',
    remainingTablets: 18,
    status: 'active'
  },
  {
    id: 'm12',
    name: 'Metoprolol Succinate',
    dosage: '50mg',
    quantity: 60,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['08:00'],
    startDate: getPastDate(40),
    endDate: getPastDate(-50),
    foodTiming: 'With Food',
    notes: 'Beta-blocker for heart rate and blood pressure control.',
    remainingTablets: 20,
    status: 'active'
  },
  {
    id: 'm13',
    name: 'Sertraline',
    dosage: '50mg',
    quantity: 30,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['09:00'],
    startDate: getPastDate(30),
    endDate: getPastDate(-60),
    foodTiming: 'No Preference',
    notes: 'For anxiety and depression management. Do not stop abruptly.',
    remainingTablets: 10,
    status: 'active'
  },
  {
    id: 'm14',
    name: 'Cough Syrup (Guaifenesin)',
    dosage: '10ml',
    quantity: 150,
    type: 'Syrup',
    frequency: 'As Needed',
    reminderTimes: ['10:00', '16:00', '22:00'],
    startDate: getPastDate(2),
    endDate: getPastDate(-3),
    foodTiming: 'No Preference',
    notes: 'For chest congestion and cough relief. Shake well.',
    remainingTablets: 90, // using ml as tablet unit mock
    status: 'active'
  },
  {
    id: 'm15',
    name: 'Insulin Glargine',
    dosage: '15 Units',
    quantity: 5,
    type: 'Injection',
    frequency: 'Daily',
    reminderTimes: ['22:00'],
    startDate: getPastDate(90),
    endDate: getPastDate(-90),
    foodTiming: 'No Preference',
    notes: 'Long-acting insulin. Administer subcutaneously in abdomen or thigh.',
    remainingTablets: 2, // pens left
    status: 'active'
  },
  {
    id: 'm16',
    name: 'Amlodipine',
    dosage: '5mg',
    quantity: 30,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['08:00'],
    startDate: getPastDate(15),
    endDate: getPastDate(-15),
    foodTiming: 'No Preference',
    notes: 'Calcium channel blocker for hypertension.',
    remainingTablets: 15,
    status: 'active'
  },
  {
    id: 'm17',
    name: 'Losartan',
    dosage: '50mg',
    quantity: 30,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['08:00'],
    startDate: getPastDate(10),
    endDate: getPastDate(-20),
    foodTiming: 'No Preference',
    notes: 'For blood pressure control. Alternate to Lisinopril.',
    remainingTablets: 20,
    status: 'active'
  },
  {
    id: 'm18',
    name: 'Simvastatin',
    dosage: '10mg',
    quantity: 30,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['21:30'],
    startDate: getPastDate(25),
    endDate: getPastDate(-35),
    foodTiming: 'No Preference',
    notes: 'Statin for lipid regulation. Avoid grapefruit juice.',
    remainingTablets: 5,
    status: 'active'
  },
  {
    id: 'm19',
    name: 'Melatonin',
    dosage: '5mg',
    quantity: 60,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['22:30'],
    startDate: getPastDate(12),
    endDate: getPastDate(-48),
    foodTiming: 'Before Food',
    notes: 'Take 30 mins before sleep to regulate sleep cycle.',
    remainingTablets: 48,
    status: 'active'
  },
  {
    id: 'm20',
    name: 'Multivitamin',
    dosage: '1 Gummies',
    quantity: 90,
    type: 'Tablet',
    frequency: 'Daily',
    reminderTimes: ['09:00'],
    startDate: getPastDate(60),
    endDate: getPastDate(-30),
    foodTiming: 'With Food',
    notes: 'General health supplement.',
    remainingTablets: 30,
    status: 'active'
  }
];

export const initialCaregivers: Caregiver[] = [
  {
    id: 'c1',
    name: 'Dr. Sarah Jenkins',
    relationship: 'Doctor',
    phone: '+1 (555) 234-5678',
    email: 's.jenkins@cardiologypartners.com',
    notificationEnabled: true,
    emergencyContact: true
  },
  {
    id: 'c2',
    name: 'Michael Miller',
    relationship: 'Spouse',
    phone: '+1 (555) 876-5432',
    email: 'michael.m@gmail.com',
    notificationEnabled: true,
    emergencyContact: true
  },
  {
    id: 'c3',
    name: 'Emily Miller',
    relationship: 'Child',
    phone: '+1 (555) 987-6543',
    email: 'emily.miller@university.edu',
    notificationEnabled: false,
    emergencyContact: false
  },
  {
    id: 'c4',
    name: 'Dr. Arthur Pendelton',
    relationship: 'Doctor',
    phone: '+1 (555) 345-6789',
    email: 'a.pendelton@endocrinology.com',
    notificationEnabled: true,
    emergencyContact: false
  },
  {
    id: 'c5',
    name: 'Linda Miller',
    relationship: 'Parent',
    phone: '+1 (555) 432-1098',
    email: 'linda.m1955@outlook.com',
    notificationEnabled: true,
    emergencyContact: false
  },
  {
    id: 'c6',
    name: 'Dr. Robert Chen',
    relationship: 'Doctor',
    phone: '+1 (555) 890-1234',
    email: 'robert.chen@allergistgroup.com',
    notificationEnabled: false,
    emergencyContact: false
  }
];

export const initialNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'reminder',
    title: 'Upcoming Dose: Lisinopril',
    message: 'Scheduled for 08:00 AM (Before Food).',
    time: '2 mins ago',
    read: false,
    medicineId: 'm1'
  },
  {
    id: 'n2',
    type: 'low_stock',
    title: 'Low Stock Alert: Atorvastatin',
    message: 'Only 12 tablets remaining. Please refill soon.',
    time: '1 hour ago',
    read: false,
    medicineId: 'm3'
  },
  {
    id: 'n3',
    type: 'warning',
    title: 'Interaction Alert',
    message: 'High risk of interaction detected between Ibuprofen and Aspirin. Check checker.',
    time: '3 hours ago',
    read: false
  },
  {
    id: 'n4',
    type: 'taken',
    title: 'Dose Taken: Levothyroxine',
    message: 'Confirmed taken at 06:35 AM.',
    time: '5 hours ago',
    read: true,
    medicineId: 'm9'
  },
  {
    id: 'n5',
    type: 'missed',
    title: 'Dose Missed: Metformin',
    message: 'You missed your 08:30 PM dose yesterday.',
    time: '15 hours ago',
    read: false,
    medicineId: 'm2'
  },
  {
    id: 'n6',
    type: 'suggestion',
    title: 'AI Tip: Vitamin D3 Absorption',
    message: 'Vitamin D3 is fat-soluble. Take it with your largest meal for 50% better absorption!',
    time: '1 day ago',
    read: true
  },
  {
    id: 'n7',
    type: 'suggestion',
    title: 'AI Tip: Avoid Grapefruit',
    message: 'Do not consume grapefruit juice while taking Simvastatin, as it increases drug concentration.',
    time: '2 days ago',
    read: true,
    medicineId: 'm18'
  },
  {
    id: 'n8',
    type: 'low_stock',
    title: 'Low Stock Alert: Insulin Glargine',
    message: 'Only 2 pens remaining. Caregiver Dr. Pendelton has been notified.',
    time: '2 days ago',
    read: true,
    medicineId: 'm15'
  },
  {
    id: 'n9',
    type: 'taken',
    title: 'Dose Taken: Atorvastatin',
    message: 'Confirmed taken at 09:02 PM yesterday.',
    time: '14 hours ago',
    read: true,
    medicineId: 'm3'
  },
  {
    id: 'n10',
    type: 'reminder',
    title: 'Upcoming Dose: Vitamin D3',
    message: 'Scheduled for 08:00 AM (With Food).',
    time: '10 mins ago',
    read: false,
    medicineId: 'm8'
  },
  // Adding more notifications to make it 30
  ...Array.from({ length: 20 }, (_, i) => {
    const types: Notification['type'][] = ['taken', 'reminder', 'suggestion', 'missed'];
    const type = types[i % types.length];
    return {
      id: `n_extra_${i}`,
      type,
      title: type === 'taken' ? 'Dose Taken: Lisinopril' : type === 'reminder' ? 'Upcoming Reminder: Metoprolol' : type === 'suggestion' ? 'AI Motivation Booster' : 'Dose Missed: Omeprazole',
      message: type === 'taken' ? 'Dose checked off successfully.' : type === 'reminder' ? 'Scheduled dose approaching.' : type === 'suggestion' ? 'Keep up your 5-day streak! You are doing great for your heart!' : 'We noticed you missed your morning dose.',
      time: `${i + 3} days ago`,
      read: true
    };
  })
];

// Helper to populate 30 days of history
export const generateHistoryData = (): HistoryRecord[] => {
  const records: HistoryRecord[] = [];
  const medicines = [
    { id: 'm1', name: 'Lisinopril', dosage: '10mg', time: '08:00' },
    { id: 'm2', name: 'Metformin', dosage: '500mg', time: '08:30' },
    { id: 'm3', name: 'Atorvastatin', dosage: '20mg', time: '21:00' },
    { id: 'm8', name: 'Vitamin D3', dosage: '2000 IU', time: '08:00' },
    { id: 'm9', name: 'Levothyroxine', dosage: '75mcg', time: '06:30' }
  ];

  // For each of the past 30 days
  for (let d = 0; d < 30; d++) {
    const dateStr = getPastDate(d);
    
    // Skip some doses to show missed/late records
    medicines.forEach(med => {
      let status: HistoryRecord['status'] = 'Taken';
      let recordTime = med.time;

      // Seed compliance variations
      const rand = Math.random();
      if (rand > 0.95) {
        status = 'Missed';
      } else if (rand > 0.85) {
        status = 'Late';
        // Add random late minutes
        const [hr] = med.time.split(':').map(Number);
        const lateHr = hr + Math.floor(Math.random() * 2);
        const lateMin = Math.floor(Math.random() * 60);
        recordTime = `${String(lateHr).padStart(2, '0')}:${String(lateMin).padStart(2, '0')}`;
      }

      records.push({
        id: `h_${d}_${med.id}`,
        medicineId: med.id,
        medicineName: med.name,
        date: dateStr,
        time: recordTime,
        status,
        dosage: med.dosage
      });
    });
  }
  return records;
};

export const initialHistory = generateHistoryData();

export const drugInteractions: DrugInteraction[] = [
  {
    med1: 'Aspirin',
    med2: 'Ibuprofen',
    severity: 'Warning',
    description: 'Combining Aspirin and Ibuprofen can decrease the cardioprotective effect of low-dose aspirin and increase the risk of gastrointestinal bleeding and ulcers.',
    recommendation: 'Avoid taking them at the same time. If both are necessary, take Aspirin at least 30 minutes before or 8 hours after Ibuprofen. Consult Dr. Sarah Jenkins.'
  },
  {
    med1: 'Lisinopril',
    med2: 'Ibuprofen',
    severity: 'Warning',
    description: 'Ibuprofen can decrease the blood pressure lowering effect of Lisinopril. It can also significantly increase the risk of kidney impairment, especially in elderly or dehydrated individuals.',
    recommendation: 'Monitor blood pressure closely. Consider alternative pain relief like Acetaminophen (Tylenol) if appropriate. Seek medical advice.'
  },
  {
    med1: 'Lisinopril',
    med2: 'Potassium Supplement',
    severity: 'Danger',
    description: 'Lisinopril can increase potassium levels in the blood. Combining it with potassium supplements can cause severe hyperkalemia (extremely high potassium levels), which can lead to life-threatening heart rhythm disorders.',
    recommendation: 'DO NOT combine without strict physician monitoring. Regular blood tests for potassium levels are required. Contact cardiologist immediately.'
  },
  {
    med1: 'Metformin',
    med2: 'Contrast Dye (Iodinated)',
    severity: 'Danger',
    description: 'Iodinated contrast material used in CT scans can cause temporary kidney damage, leading to Metformin accumulation and a life-threatening condition called Lactic Acidosis.',
    recommendation: 'Stop taking Metformin 48 hours prior to and 48 hours after any medical procedure involving contrast dyes. Resume only after kidney tests are clear.'
  },
  {
    med1: 'Atorvastatin',
    med2: 'Amiodarone',
    severity: 'Warning',
    description: 'Amiodarone can increase the levels of Atorvastatin in the body, which elevates the risk of severe muscle damage (myopathy) and kidney injury.',
    recommendation: 'Lower doses of Atorvastatin (max 20mg daily) are recommended when combined. Report any unexplained muscle pain or weakness immediately.'
  },
  {
    med1: 'Sertraline',
    med2: 'Aspirin',
    severity: 'Warning',
    description: 'Sertraline (an SSRI) can inhibit platelet aggregation, and combining it with blood thinners like Aspirin increases the risk of internal bleeding.',
    recommendation: 'Monitor for signs of unusual bruising or bleeding (such as nosebleeds or dark stools). Keep medical providers updated.'
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'cmsg1',
    sender: 'ai',
    text: 'Hello! I am your AI Health Assistant. I can help answer questions about your medications, check for interactions, provide storage tips, or motivate you to stay on schedule. What would you like to know today?',
    timestamp: new Date(Date.now() - 3600000) // 1 hour ago
  }
];
