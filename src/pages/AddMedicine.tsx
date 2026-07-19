import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import { Plus, Trash2, Calendar, Clock, ArrowLeft } from 'lucide-react';

export const AddMedicine: React.FC = () => {
  const navigate = useNavigate();
  const { addMedicine } = useApp();
  const [reminderTimes, setReminderTimes] = useState<string[]>(['08:00']);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      dosage: '',
      quantity: 30,
      type: 'Tablet' as const,
      frequency: 'Daily' as const,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      foodTiming: 'After Food' as const,
      notes: ''
    }
  });

  const handleAddTime = () => {
    setReminderTimes([...reminderTimes, '12:00']);
  };

  const handleRemoveTime = (index: number) => {
    if (reminderTimes.length > 1) {
      setReminderTimes(reminderTimes.filter((_, i) => i !== index));
    } else {
      showToast('At least one reminder time is required.', 'error');
    }
  };

  const handleTimeChange = (index: number, val: string) => {
    const updated = [...reminderTimes];
    updated[index] = val;
    setReminderTimes(updated);
  };

  const onSubmit = (data: any) => {
    const medPayload = {
      name: data.name,
      dosage: data.dosage,
      quantity: Number(data.quantity),
      type: data.type,
      frequency: data.frequency,
      reminderTimes: reminderTimes,
      startDate: data.startDate,
      endDate: data.endDate,
      foodTiming: data.foodTiming,
      notes: data.notes
    };

    addMedicine(medPayload);
    showToast('Prescription added successfully!', 'success');
    navigate('/medicines');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Medicines', path: '/medicines' }, { label: 'Add Schedule' }]} />
        <div className="flex items-center gap-3 mt-1">
          <Link to="/medicines">
            <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-700 transition-colors cursor-pointer">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none">Add Medication</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl mx-auto">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Medication Details</CardTitle>
            <CardDescription>Schedule a new prescription with custom reminders and stock levels.</CardDescription>
          </CardHeader>
          
          <CardContent className="flex flex-col gap-5 text-left">
            {/* Med name & dosage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Medicine Name"
                placeholder="e.g. Lisinopril, Lipitor"
                error={errors.name?.message}
                {...register('name', { required: 'Medicine name is required' })}
              />
              <Input
                label="Dosage"
                placeholder="e.g. 10mg, 1 pill, 5ml"
                error={errors.dosage?.message}
                {...register('dosage', { required: 'Dosage is required' })}
              />
            </div>

            {/* Type & Initial Quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Medicine Type"
                options={[
                  { value: 'Tablet', label: 'Tablet' },
                  { value: 'Capsule', label: 'Capsule' },
                  { value: 'Syrup', label: 'Syrup' },
                  { value: 'Injection', label: 'Injection' },
                  { value: 'Other', label: 'Other' }
                ]}
                {...register('type')}
              />
              <Input
                label="Total Quantity (Initial Stock)"
                type="number"
                placeholder="e.g. 30, 60"
                error={errors.quantity?.message}
                {...register('quantity', {
                  required: 'Quantity is required',
                  min: { value: 1, message: 'Quantity must be at least 1' }
                })}
              />
            </div>

            {/* Frequency & Food timing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Frequency"
                options={[
                  { value: 'Daily', label: 'Daily' },
                  { value: 'Bi-daily', label: 'Bi-daily' },
                  { value: 'Weekly', label: 'Weekly' },
                  { value: 'As Needed', label: 'As Needed' }
                ]}
                {...register('frequency')}
              />
              <Select
                label="Meal Instructions"
                options={[
                  { value: 'Before Food', label: 'Before Food' },
                  { value: 'After Food', label: 'After Food' },
                  { value: 'With Food', label: 'With Food' },
                  { value: 'No Preference', label: 'No Preference' }
                ]}
                {...register('foodTiming')}
              />
            </div>

            {/* Dynamic reminder times */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-700">
                Reminder Times
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-center">
                {reminderTimes.map((time, idx) => (
                  <div key={idx} className="relative flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-2.5" />
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => handleTimeChange(idx, e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800"
                    />
                    {reminderTimes.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTime(idx)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                        title="Remove Time"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
                
                <Button
                  type="button"
                  onClick={handleAddTime}
                  variant="outline"
                  size="sm"
                  className="font-bold text-xs gap-1 py-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Time</span>
                </Button>
              </div>
            </div>

            {/* Dates range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Start Date</span>
                </label>
                <input
                  type="date"
                  className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800"
                  {...register('startDate', { required: 'Start date is required' })}
                />
              </div>
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>End Date</span>
                </label>
                <input
                  type="date"
                  className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800"
                  {...register('endDate', { required: 'End date is required' })}
                />
              </div>
            </div>

            {/* Physician notes */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-700">
                Special Instructions / Notes
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Take with a full glass of water. Report any persistent skin rashes to Dr. Sarah Jenkins."
                className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 placeholder-slate-400"
                {...register('notes')}
              />
            </div>

            {/* Form actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-2">
              <Link to="/medicines">
                <Button type="button" variant="outline" className="font-semibold text-sm">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" variant="primary" className="font-bold text-sm">
                Save Schedule
              </Button>
            </div>

          </CardContent>
        </Card>
      </form>

    </div>
  );
};
