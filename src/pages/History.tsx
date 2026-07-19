import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Clock, Calendar as CalendarIcon, CheckCircle2, AlertTriangle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export const History: React.FC = () => {
  const { history } = useApp();

  // Selected date state for the log timeline
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  
  // Selected month for the calendar view (0-indexed, e.g., 6 = July)
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Get days in the selected month
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const totalDays = getDaysInMonth(selectedMonth, selectedYear);

  // Group history by date
  const getDailyStatusForMonth = (day: number) => {
    const formattedDay = String(day).padStart(2, '0');
    const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
    const targetDateStr = `${selectedYear}-${formattedMonth}-${formattedDay}`;
    
    const dayRecords = history.filter(h => h.date === targetDateStr);
    if (dayRecords.length === 0) return 'none';

    const hasMissed = dayRecords.some(r => r.status === 'Missed');
    const hasLate = dayRecords.some(r => r.status === 'Late');
    
    if (hasMissed) return 'Missed';
    if (hasLate) return 'Late';
    return 'Taken';
  };

  // Get records for the currently selected date
  const selectedDateRecords = history.filter(h => h.date === selectedDate);

  const handleDayClick = (day: number) => {
    const formattedDay = String(day).padStart(2, '0');
    const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
    setSelectedDate(`${selectedYear}-${formattedMonth}-${formattedDay}`);
  };

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(prev => prev - 1);
    } else {
      setSelectedMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(prev => prev + 1);
    } else {
      setSelectedMonth(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Medication History' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">Medication History</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calendar Grid Box */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
              <CardTitle>Compliance Calendar</CardTitle>
              <CardDescription>Visual health logs. Click any cell to view daily timeline.</CardDescription>
            </div>
            {/* Month selectors */}
            <div className="flex items-center gap-2 shrink-0 bg-slate-50 border border-slate-200 rounded-lg p-1">
              <button
                onClick={handlePrevMonth}
                className="p-1 hover:bg-white rounded cursor-pointer text-slate-500 hover:text-slate-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-slate-700 min-w-[100px] text-center">
                {months[selectedMonth]} {selectedYear}
              </span>
              <button
                onClick={handleNextMonth}
                className="p-1 hover:bg-white rounded cursor-pointer text-slate-500 hover:text-slate-700"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </CardHeader>

          <CardContent>
            {/* Legend Indicators */}
            <div className="flex flex-wrap items-center gap-4 mb-5 border-b border-slate-100 pb-4 text-xs font-bold text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-emerald-500 border border-emerald-600 block shrink-0" />
                <span>All Taken (100% Adherence)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-amber-400 border border-amber-500 block shrink-0" />
                <span>Late Doses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-rose-500 border border-rose-600 block shrink-0" />
                <span>Missed Doses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-200 block shrink-0" />
                <span>No Records / Future</span>
              </div>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-7 gap-2.5">
              {/* Day headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-bold text-[10px] text-slate-400 uppercase py-1 select-none">
                  {day}
                </div>
              ))}

              {/* Pad blank cells for start day offset */}
              {Array.from({ length: new Date(selectedYear, selectedMonth, 1).getDay() }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square bg-slate-50/50 rounded-lg border border-slate-100/30" />
              ))}

              {/* Day cells */}
              {Array.from({ length: totalDays }).map((_, i) => {
                const dayNum = i + 1;
                const status = getDailyStatusForMonth(dayNum);
                
                const formattedDay = String(dayNum).padStart(2, '0');
                const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
                const dateString = `${selectedYear}-${formattedMonth}-${formattedDay}`;
                const isSelected = selectedDate === dateString;

                const statusStyles = {
                  none: 'bg-slate-50 text-slate-500 hover:bg-slate-100 border-slate-100',
                  Taken: 'bg-emerald-500 text-white hover:bg-emerald-600 border-emerald-600',
                  Late: 'bg-amber-400 text-white hover:bg-amber-500 border-amber-500',
                  Missed: 'bg-rose-500 text-white hover:bg-rose-600 border-rose-600'
                };

                return (
                  <button
                    key={dayNum}
                    onClick={() => handleDayClick(dayNum)}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center relative cursor-pointer font-bold text-xs md:text-sm transition-all ${
                      statusStyles[status]
                    } ${isSelected ? 'ring-2 ring-primary ring-offset-2 scale-[1.03]' : ''}`}
                  >
                    <span>{dayNum}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Selected Date Timeline Feed */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 select-none">
              <CalendarIcon className="w-5 h-5 text-primary shrink-0" />
              <span>Dose Logs for {selectedDate}</span>
            </CardTitle>
            <CardDescription>Daily chronological timeline of medicine confirms.</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto max-h-[380px] flex flex-col gap-3">
            {selectedDateRecords.length === 0 ? (
              <EmptyState
                title="No History Logs"
                description="There are no medication records logged for this date. Future dates or unscheduled days will appear empty."
              />
            ) : (
              selectedDateRecords.map(record => {
                const statusIcons = {
                  Taken: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
                  Late: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
                  Missed: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                };

                const statusBorders = {
                  Taken: 'border-emerald-100 bg-emerald-50/20',
                  Late: 'border-amber-100 bg-amber-50/20',
                  Missed: 'border-rose-100 bg-rose-50/20'
                };

                return (
                  <div
                    key={record.id}
                    className={`p-3 border rounded-xl flex gap-3 items-center text-left ${statusBorders[record.status]}`}
                  >
                    {statusIcons[record.status]}
                    <div className="flex-1 flex flex-col gap-0.5">
                      <span className="font-bold text-slate-800 text-xs md:text-sm">
                        {record.medicineName}
                      </span>
                      <span className="text-[11px] text-slate-500 font-semibold mt-0.5">
                        Dosage: {record.dosage} &bull; Status: {record.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold shrink-0">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>{record.time}</span>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
