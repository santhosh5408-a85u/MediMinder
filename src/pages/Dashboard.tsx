import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CircularProgress } from '../components/ui/Progress';
import { showToast } from '../components/ui/Toast';
import {
  Pill,
  Clock,
  Flame,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Search,
  Check,
  Plus,
  Scan,
  Shield,
  Bell
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const {
    medicines,
    history,
    notifications,
    takeDose,
    skipDose
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  // 1. Calculate general stats
  const activeMeds = medicines.filter(m => m.status === 'active');
  const lowStockMeds = activeMeds.filter(m => m.remainingTablets <= 5);
  
  // Calculate today's adherence stats
  const todayStr = new Date().toISOString().split('T')[0];
  const todayHistory = history.filter(h => h.date === todayStr);
  const takenCount = todayHistory.filter(h => h.status === 'Taken' || h.status === 'Late').length;
  const missedCount = todayHistory.filter(h => h.status === 'Missed').length;

  // Let's build today's expected doses list dynamically
  // Each medicine has times. We create an item for each time.
  const todayTimelineDoses: Array<{
    id: string;
    medId: string;
    name: string;
    dosage: string;
    time: string;
    foodTiming: string;
    status: 'Taken' | 'Late' | 'Missed' | 'Upcoming';
  }> = [];

  activeMeds.forEach(med => {
    med.reminderTimes.forEach(time => {
      // Check if there is history matching today, this medicine, and approximately this time
      const histMatch = todayHistory.find(
        h => h.medicineId === med.id && h.time === time
      );

      let status: 'Taken' | 'Late' | 'Missed' | 'Upcoming' = 'Upcoming';
      if (histMatch) {
        status = histMatch.status as 'Taken' | 'Late' | 'Missed';
      } else {
        // Check if the scheduled time has already passed today
        const [schHr, schMin] = time.split(':').map(Number);
        const now = new Date();
        const schDate = new Date();
        schDate.setHours(schHr, schMin, 0);
        if (now > schDate) {
          status = 'Missed';
        }
      }

      todayTimelineDoses.push({
        id: `${med.id}_${time}`,
        medId: med.id,
        name: med.name,
        dosage: med.dosage,
        time,
        foodTiming: med.foodTiming,
        status
      });
    });
  });

  // Sort timeline by time
  todayTimelineDoses.sort((a, b) => a.time.localeCompare(b.time));

  // Filter timeline based on search
  const filteredTimeline = todayTimelineDoses.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalTodayDoses = todayTimelineDoses.length;
  const todayCompletionPct = totalTodayDoses > 0 
    ? Math.round((takenCount / totalTodayDoses) * 100) 
    : 100;

  // Overall adherence calculation (over the past 30 days)
  const totalLogs = history.length;
  const totalTaken = history.filter(h => h.status === 'Taken' || h.status === 'Late').length;
  const overallAdherence = totalLogs > 0 ? Math.round((totalTaken / totalLogs) * 100) : 92;

  const handleQuickCheck = (medId: string, time: string) => {
    takeDose(medId, time, 'Taken');
    showToast('Dose recorded successfully!', 'success');
  };

  const handleQuickSkip = (medId: string, time: string) => {
    skipDose(medId, time);
    showToast('Dose skipped.', 'info');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Search & Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">Dashboard</h1>
          <p className="text-xs md:text-sm text-slate-500">Track and monitor your daily medication adherence.</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search today's schedule..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Greeting Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md relative overflow-hidden">
        {/* Glow circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-20 -translate-y-20 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-10 translate-y-10 blur-xl pointer-events-none" />
        
        <div className="flex flex-col gap-2">
          <Badge variant="accent" className="w-fit text-[10px] font-extrabold uppercase bg-amber-400/20 text-amber-200 border-amber-400/30">
            ☀️ Today's Summary
          </Badge>
          <h2 className="text-xl md:text-2xl font-black tracking-tight leading-none">Good day, Alex Miller!</h2>
          <p className="text-xs md:text-sm text-blue-100 max-w-lg leading-relaxed">
            {totalTodayDoses > 0 ? (
              `You've taken ${takenCount} of ${totalTodayDoses} doses scheduled for today. You're doing great keeping your blood pressure stable!`
            ) : (
              'You have no medication reminders scheduled for today. Add a medicine to get started!'
            )}
          </p>
        </div>

        {totalTodayDoses > 0 && (
          <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 flex items-center gap-4 shrink-0 w-full md:w-auto">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">Completion</span>
              <span className="text-2xl font-black">{todayCompletionPct}%</span>
            </div>
            <div className="w-1.5 h-10 bg-white/20 rounded-full overflow-hidden flex flex-col justify-end">
              <div className="bg-white rounded-full transition-all duration-500" style={{ height: `${todayCompletionPct}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/medicines/add" className="group">
          <Card className="hover:shadow-md hover:border-primary/30 transition-all duration-200 h-full">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-50 text-primary border border-blue-100 group-hover:bg-primary group-hover:text-white transition-colors duration-200 shrink-0">
                <Plus className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors text-sm md:text-base">Add Medicine</span>
                <span className="text-[11px] text-slate-400 leading-none mt-1">Schedule new prescriptions</span>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/scanner" className="group">
          <Card className="hover:shadow-md hover:border-primary/30 transition-all duration-200 h-full">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-secondary border border-emerald-100 group-hover:bg-secondary group-hover:text-white transition-colors duration-200 shrink-0">
                <Scan className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 dark:text-white group-hover:text-secondary transition-colors text-sm md:text-base">Scan Prescription</span>
                <span className="text-[11px] text-slate-400 leading-none mt-1">OCR scanned imports</span>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/checker" className="group">
          <Card className="hover:shadow-md hover:border-primary/30 transition-all duration-200 h-full">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-50 text-accent border border-amber-100 group-hover:bg-accent group-hover:text-white transition-colors duration-200 shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 dark:text-white group-hover:text-accent transition-colors text-sm md:text-base">Drug Checker</span>
                <span className="text-[11px] text-slate-400 leading-none mt-1">Identify safety overlaps</span>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Adherence Circle */}
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <CircularProgress value={overallAdherence} size={110} />
          <h3 className="font-bold text-slate-800 dark:text-white mt-4 text-sm md:text-base">Adherence Score</h3>
          <p className="text-[11px] text-slate-400 mt-1">Calculated over past 30 days compliance</p>
        </Card>

        {/* Streak card */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Streak</span>
            <div className="p-2 bg-amber-50 text-amber-500 rounded-lg border border-amber-100">
              <Flame className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">12 Days</span>
            <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs mt-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+2 Days since last week</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Keep it up! Caregivers are notified.</span>
        </Card>

        {/* Missed Doses card */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Missed Doses</span>
            <div className="p-2 bg-rose-50 text-rose-500 rounded-lg border border-rose-100">
              <AlertTriangle className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">{missedCount} Doses</span>
            <div className="flex items-center gap-1 text-slate-500 font-bold text-xs mt-1.5">
              <span>Today's skipped list</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Avoid skipping critical cardiovascular medication.</span>
        </Card>

        {/* Medicines Left (Refill Warning) */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Refills Needed</span>
            <div className="p-2 bg-rose-50 text-rose-500 rounded-lg border border-rose-100">
              <Pill className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">{lowStockMeds.length} Items</span>
            <div className="flex flex-col gap-0.5 text-xs text-rose-500 font-semibold mt-1">
              {lowStockMeds.slice(0, 2).map(m => (
                <span key={m.id}>&bull; {m.name} ({m.remainingTablets} left)</span>
              ))}
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Refill notifications sent to Dr. Sarah Jenkins.</span>
        </Card>

      </div>

      {/* Timeline Schedule & Notifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Timeline */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Chronological medication checklist for today</CardDescription>
            </div>
            <Link to="/history" className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-0.5 select-none">
              <span>Full History</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </CardHeader>
          
          <CardContent className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[420px]">
            {filteredTimeline.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 my-4">
                <Clock className="w-12 h-12 text-slate-300 mb-2" />
                <span className="font-bold text-sm">No items found</span>
                <span className="text-xs text-slate-400">Search matches nothing or schedule is empty.</span>
              </div>
            ) : (
              filteredTimeline.map(dose => {
                const badgeVariants = {
                  Taken: 'secondary',
                  Late: 'accent',
                  Missed: 'danger',
                  Upcoming: 'primary'
                } as const;

                return (
                  <div
                    key={dose.id}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-900/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col gap-0.5 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 dark:text-white text-sm md:text-base leading-none">
                            {dose.name}
                          </span>
                          <Badge variant={badgeVariants[dose.status]} className="text-[10px] py-0 leading-none">
                            {dose.status}
                          </Badge>
                        </div>
                        <span className="text-xs text-slate-500 font-semibold mt-1">
                          Dosage: {dose.dosage} &bull; {dose.foodTiming}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        <span>{dose.time}</span>
                      </div>

                      {dose.status !== 'Taken' && dose.status !== 'Late' && (
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => handleQuickCheck(dose.medId, dose.time)}
                            variant="secondary"
                            size="sm"
                            className="font-bold gap-1 px-3 py-1 text-xs"
                          >
                            <Check className="w-3 h-3" />
                            <span>Confirm</span>
                          </Button>
                          <Button
                            onClick={() => handleQuickSkip(dose.medId, dose.time)}
                            variant="ghost"
                            size="sm"
                            className="text-rose-500 hover:bg-rose-50 p-1 rounded"
                            title="Skip Dose"
                          >
                            Skip
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        {/* Notifications Widget */}
        <Card className="flex flex-col">
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
              <CardTitle>Recent Alerts</CardTitle>
              <CardDescription>System warnings and AI tips</CardDescription>
            </div>
            <Link to="/notifications" className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-0.5 select-none">
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </CardHeader>

          <CardContent className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[420px]">
            {notifications.slice(0, 5).map(notif => {
              const types = {
                reminder: 'bg-blue-50 text-blue-600 border-blue-100',
                taken: 'bg-emerald-50 text-emerald-600 border-emerald-100',
                missed: 'bg-rose-50 text-rose-600 border-rose-100',
                low_stock: 'bg-rose-50 text-rose-600 border-rose-100',
                warning: 'bg-amber-50 text-amber-600 border-amber-100',
                suggestion: 'bg-indigo-50 text-indigo-600 border-indigo-100'
              };

              return (
                <div
                  key={notif.id}
                  className="p-3 border rounded-xl border-slate-100 dark:border-slate-800/80 bg-slate-50/10 flex gap-3 text-left items-start hover:bg-slate-50 transition-colors"
                >
                  <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${types[notif.type]}`}>
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-slate-800 dark:text-white text-xs md:text-sm">
                      {notif.title}
                    </span>
                    <p className="text-[11px] text-slate-500 leading-normal">{notif.message}</p>
                    <span className="text-[10px] text-slate-400 mt-1">{notif.time}</span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
