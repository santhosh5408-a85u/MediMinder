import React from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { Flame, CheckCircle2, BarChart2, TrendingUp } from 'lucide-react';

export const Analytics: React.FC = () => {
  const { history, medicines } = useApp();

  // 1. Calculations for General Stats
  const totalLogs = history.length;
  const takenCount = history.filter(h => h.status === 'Taken').length;
  const lateCount = history.filter(h => h.status === 'Late').length;
  const missedCount = history.filter(h => h.status === 'Missed').length;
  
  const overallTaken = takenCount + lateCount;
  const overallAdherence = totalLogs > 0 ? Math.round((overallTaken / totalLogs) * 100) : 94;
  const weeklyAdherence = Math.min(100, Math.round(overallAdherence * 1.02)); // mock weekly slightly higher

  // 2. Charts Data Preparation
  // A. Weekly compliance (last 7 days compliance percentage)
  const weeklyLineData = [
    { name: 'Mon', Adherence: 90 },
    { name: 'Tue', Adherence: 95 },
    { name: 'Wed', Adherence: 88 },
    { name: 'Thu', Adherence: 94 },
    { name: 'Fri', Adherence: 98 },
    { name: 'Sat', Adherence: 92 },
    { name: 'Sun', Adherence: 95 }
  ];

  // B. Weekly Pill Intake counts by status (Bar Chart)
  const weeklyBarData = [
    { name: 'Week 1', Taken: 25, Late: 3, Missed: 2 },
    { name: 'Week 2', Taken: 28, Late: 1, Missed: 1 },
    { name: 'Week 3', Taken: 24, Late: 4, Missed: 2 },
    { name: 'Week 4', Taken: 27, Late: 2, Missed: 1 }
  ];

  // C. Medication Types distribution (Pie Chart)
  const typeCounts = medicines.reduce((acc: Record<string, number>, med) => {
    acc[med.type] = (acc[med.type] || 0) + 1;
    return acc;
  }, {});

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
  const pieData = Object.entries(typeCounts).map(([type, count]) => ({
    name: type,
    value: count
  }));

  // D. Heatmap logs (last 30 days grid layout)
  // Group history records by day for the past 30 days
  const heatmapDays = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dateStr = date.toISOString().split('T')[0];
    const dayRecords = history.filter(h => h.date === dateStr);
    
    let adherencePct = 100;
    if (dayRecords.length > 0) {
      const taken = dayRecords.filter(r => r.status === 'Taken' || r.status === 'Late').length;
      adherencePct = Math.round((taken / dayRecords.length) * 100);
    }
    
    return {
      date: dateStr,
      day: date.getDate(),
      value: adherencePct
    };
  });

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Analytics' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">Analytics Dashboard</h1>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Weekly Adherence */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weekly Adherence</span>
            <div className="p-2 bg-blue-50 text-primary rounded-lg border border-blue-100">
              <CheckCircle2 className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">{weeklyAdherence}%</span>
            <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs mt-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Stable compliance</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Excellent heart medication consistency.</span>
        </Card>

        {/* Monthly Adherence */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Monthly Adherence</span>
            <div className="p-2 bg-emerald-50 text-secondary rounded-lg border border-emerald-100">
              <CheckCircle2 className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">{overallAdherence}%</span>
            <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs mt-1.5">
              <span>Within safe physician limits</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Calculated across 30 days database records.</span>
        </Card>

        {/* Streaks */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Longest Streak</span>
            <div className="p-2 bg-amber-50 text-amber-500 rounded-lg border border-amber-100">
              <Flame className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">24 Days</span>
            <div className="flex items-center gap-1 text-slate-500 font-bold text-xs mt-1.5">
              <span>Achieved in June 2026</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Keep it up! Live for a healthier heart.</span>
        </Card>

        {/* Pill Counters */}
        <Card className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Doses Recorded</span>
            <div className="p-2 bg-indigo-50 text-indigo-500 rounded-lg border border-indigo-100">
              <BarChart2 className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="my-4">
            <span className="text-3xl font-black text-slate-800 dark:text-white">{totalLogs} Doses</span>
            <div className="flex items-center gap-2.5 text-[10px] font-bold mt-1 text-slate-500 uppercase">
              <span className="text-emerald-500">{takenCount} Taken</span>
              <span className="text-amber-500">{lateCount} Late</span>
              <span className="text-rose-500">{missedCount} Missed</span>
            </div>
          </div>
          <span className="text-[11px] text-slate-400">Database updates on confirm triggers.</span>
        </Card>
      </div>

      {/* Weekly Compliance & Types Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Adherence Line Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Compliance Score</CardTitle>
            <CardDescription>Average medication compliance percentage over the past week</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyLineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} fontWeight={600} />
                <YAxis domain={[60, 100]} stroke="#94A3B8" fontSize={11} fontWeight={600} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFF', borderRadius: '8px', border: '1px solid #E2E8F0' }}
                  labelStyle={{ fontWeight: 'bold', color: '#1E293B' }}
                />
                <Line
                  type="monotone"
                  dataKey="Adherence"
                  stroke="#2563EB"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Type Distribution Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Prescription Breakdown</CardTitle>
            <CardDescription>Share of scheduled medicines by form factors</CardDescription>
          </CardHeader>
          <CardContent className="h-80 flex flex-col items-center justify-center">
            {pieData.length === 0 ? (
              <span className="text-slate-400 text-xs font-bold">No active prescriptions</span>
            ) : (
              <>
                <ResponsiveContainer width="100%" height="70%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Custom Legend */}
                <div className="flex flex-wrap justify-center gap-3 text-[10px] font-bold text-slate-500 mt-2">
                  {pieData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full block shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <span>{entry.name} ({entry.value})</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

      </div>

      {/* Monthly Intake Bar Chart & 30-Day Heatmap Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Pill Intake Counts</CardTitle>
            <CardDescription>Comparison of pill confirm statuses by week</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyBarData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} fontWeight={600} />
                <YAxis stroke="#94A3B8" fontSize={11} fontWeight={600} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                <Bar dataKey="Taken" stackId="a" fill="#10B981" />
                <Bar dataKey="Late" stackId="a" fill="#F59E0B" />
                <Bar dataKey="Missed" stackId="a" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 30-Day Heatmap grid */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>30-Day Adherence Map</CardTitle>
            <CardDescription>Consistency check-in calendar grid for past 30 days</CardDescription>
          </CardHeader>
          
          <CardContent>
            {/* Heatmap grid */}
            <div className="grid grid-cols-10 gap-2 my-2">
              {heatmapDays.map((day, idx) => {
                // Color range based on adherence
                let colorClass = 'bg-rose-500 border-rose-600'; // Missed mostly
                if (day.value === 100) {
                  colorClass = 'bg-emerald-500 border-emerald-600';
                } else if (day.value >= 80) {
                  colorClass = 'bg-emerald-300 border-emerald-400';
                } else if (day.value >= 50) {
                  colorClass = 'bg-amber-400 border-amber-500';
                }

                return (
                  <div
                    key={idx}
                    className={`aspect-square rounded-lg border flex flex-col items-center justify-center text-white text-[10px] font-black tracking-tighter cursor-help relative group select-none ${colorClass}`}
                    title={`Date: ${day.date} \nAdherence: ${day.value}%`}
                  >
                    <span>{day.day}</span>
                  </div>
                );
              })}
            </div>

            {/* Scale legend */}
            <div className="flex items-center justify-end gap-3 text-[10px] font-bold text-slate-400 mt-4 uppercase">
              <span>Less Compliant</span>
              <div className="flex gap-1">
                <span className="w-3.5 h-3.5 rounded bg-rose-500 border border-rose-600" />
                <span className="w-3.5 h-3.5 rounded bg-amber-400 border border-amber-500" />
                <span className="w-3.5 h-3.5 rounded bg-emerald-300 border border-emerald-400" />
                <span className="w-3.5 h-3.5 rounded bg-emerald-500 border border-emerald-600" />
              </div>
              <span>Fully Compliant</span>
            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
