import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { EmptyState } from '../components/ui/EmptyState';
import { showToast } from '../components/ui/Toast';
import type { Notification } from '../types';
import { CheckCheck, Search, AlertTriangle, Pill, CheckCircle2, XCircle, Sparkles, Clock } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  const [filterType, setFilterType] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                          n.message.toLowerCase().includes(search.toLowerCase());
    
    if (filterType === 'unread') return matchesSearch && !n.read;
    if (filterType === 'reminder') return matchesSearch && (n.type === 'reminder' || n.type === 'taken' || n.type === 'missed');
    if (filterType === 'warning') return matchesSearch && (n.type === 'warning' || n.type === 'low_stock');
    if (filterType === 'ai') return matchesSearch && n.type === 'suggestion';
    return matchesSearch;
  });

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'reminder':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'taken':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'missed':
        return <XCircle className="w-4 h-4 text-rose-500" />;
      case 'low_stock':
        return <Pill className="w-4 h-4 text-rose-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'suggestion':
        return <Sparkles className="w-4 h-4 text-indigo-500" />;
    }
  };

  const getBadge = (type: Notification['type']) => {
    switch (type) {
      case 'reminder': return <Badge variant="primary">Reminder</Badge>;
      case 'taken': return <Badge variant="secondary">Taken</Badge>;
      case 'missed': return <Badge variant="danger">Missed</Badge>;
      case 'low_stock': return <Badge variant="danger">Low Stock</Badge>;
      case 'warning': return <Badge variant="accent">Warning</Badge>;
      case 'suggestion': return <Badge variant="accent">AI Tip</Badge>;
    }
  };

  const handleMarkAll = () => {
    markAllNotificationsRead();
    showToast('All notifications marked as read.', 'info');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1.5 text-left">
          <Breadcrumb items={[{ label: 'Notifications' }]} />
          <div className="flex items-center gap-3 mt-1">
            <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none">
              Notification Center
            </h1>
            {unreadCount > 0 && (
              <Badge variant="danger" className="text-xs font-bold px-2.5 py-0.5">
                {unreadCount} Unread
              </Badge>
            )}
          </div>
        </div>

        {unreadCount > 0 && (
          <Button onClick={handleMarkAll} variant="outline" size="sm" className="font-bold gap-2">
            <CheckCheck className="w-4 h-4 text-primary" />
            <span>Mark All as Read</span>
          </Button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {[
            { id: 'all', label: 'All Notifications' },
            { id: 'unread', label: 'Unread' },
            { id: 'reminder', label: 'Doses & Logs' },
            { id: 'warning', label: 'Warnings & Stock' },
            { id: 'ai', label: 'AI Tips' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === tab.id
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search alerts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
          />
        </div>

      </Card>

      {/* Notification List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          title="No Notifications Found"
          description="Your inbox is clear. You have no notifications matching your current filter criteria."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredNotifications.map(notif => (
            <Card
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`p-4 transition-all duration-150 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left ${
                !notif.read
                  ? 'border-l-4 border-l-primary bg-primary/5 dark:bg-primary/10 font-medium'
                  : 'bg-white dark:bg-slate-900 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs shrink-0">
                  {getIcon(notif.type)}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-800 dark:text-white text-sm md:text-base">
                      {notif.title}
                    </span>
                    {getBadge(notif.type)}
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    {notif.message}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0 text-xs font-semibold text-slate-400">
                <span>{notif.time}</span>
                {!notif.read && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      markNotificationRead(notif.id);
                    }}
                    className="p-1 hover:text-primary transition-colors cursor-pointer"
                    title="Mark as read"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

    </div>
  );
};
