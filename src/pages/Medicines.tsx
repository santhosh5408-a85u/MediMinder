import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import type { Medicine } from '../types';
import {
  Pill,
  Search,
  Grid,
  List,
  Plus,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const Medicines: React.FC = () => {
  const { medicines, deleteMedicine, updateMedicine } = useApp();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [sortBy, setSortBy] = useState<'name' | 'stock'>('name');

  // Modals state
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter & Sort
  const filteredMeds = medicines
    .filter(m => {
      const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'all' || m.type === typeFilter;
      const matchStatus = statusFilter === 'all' || m.status === statusFilter;
      return matchSearch && matchType && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else {
        return a.remainingTablets - b.remainingTablets;
      }
    });

  // Paginated meds
  const totalPages = Math.ceil(filteredMeds.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeds = filteredMeds.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id: string) => {
    deleteMedicine(id);
    setDeleteConfirmId(null);
    setSelectedMed(null);
    showToast('Medicine deleted successfully.', 'info');
  };

  const handleToggleStatus = (med: Medicine) => {
    const updated: Medicine = {
      ...med,
      status: med.status === 'active' ? 'inactive' : 'active'
    };
    updateMedicine(updated);
    showToast(`${med.name} marked as ${updated.status === 'active' ? 'Active' : 'Suspended'}.`, 'info');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header & Breadcrumb */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1.5">
          <Breadcrumb items={[{ label: 'Medicines' }]} />
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">My Medicines</h1>
        </div>

        <Link to="/medicines/add">
          <Button variant="primary" size="md" className="font-bold gap-2">
            <Plus className="w-4 h-4" />
            <span>Add Medicine</span>
          </Button>
        </Link>
      </div>

      {/* Filters Panel */}
      <Card className="p-4 flex flex-col md:flex-row md:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by medicine name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
          />
        </div>

        {/* Type Select */}
        <div className="w-full md:w-44">
          <select
            value={typeFilter}
            onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Types</option>
            <option value="Tablet">Tablets</option>
            <option value="Capsule">Capsules</option>
            <option value="Syrup">Syrups</option>
            <option value="Injection">Injections</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Status Select */}
        <div className="w-full md:w-40">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Schedule</option>
            <option value="inactive">Suspended</option>
          </select>
        </div>

        {/* Sort Select */}
        <div className="w-full md:w-40">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'stock')}
            className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
          >
            <option value="name">Sort A - Z</option>
            <option value="stock">Sort by Low Stock</option>
          </select>
        </div>

        {/* View Switcher */}
        <div className="flex border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shrink-0 self-end md:self-auto">
          <button
            onClick={() => setViewMode('card')}
            className={`p-2 transition-colors cursor-pointer ${
              viewMode === 'card' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600'
            }`}
            title="Card View"
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 transition-colors cursor-pointer ${
              viewMode === 'table' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600'
            }`}
            title="Table View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </Card>

      {/* Main List */}
      {filteredMeds.length === 0 ? (
        <EmptyState
          title="No Medications Found"
          description="We couldn't find any medications matching your active filters. Try searching for something else or add a new medicine."
          action={
            <Link to="/medicines/add">
              <Button variant="primary" size="sm" className="font-bold">
                Add Medication
              </Button>
            </Link>
          }
        />
      ) : viewMode === 'card' ? (
        // CARD VIEW
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedMeds.map(med => (
            <Card
              key={med.id}
              className={`hover:shadow-md transition-all duration-200 flex flex-col justify-between ${
                med.status === 'inactive' ? 'opacity-65' : ''
              } ${med.remainingTablets <= 5 ? 'border-l-4 border-l-rose-500' : ''}`}
            >
              <CardContent className="p-5 flex flex-col gap-4 text-left">
                {/* Title */}
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-primary border border-blue-100 flex items-center justify-center shrink-0">
                      <Pill className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 dark:text-white leading-none">{med.name}</span>
                      <span className="text-[10px] text-slate-400 font-bold mt-1 uppercase">{med.type} &bull; {med.dosage}</span>
                    </div>
                  </div>
                  <Badge variant={med.status === 'active' ? 'secondary' : 'neutral'}>
                    {med.status === 'active' ? 'Active' : 'Suspended'}
                  </Badge>
                </div>

                {/* Info block */}
                <div className="flex flex-col gap-2 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="font-semibold">{med.reminderTimes.join(', ')} ({med.frequency})</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="font-semibold">{med.foodTiming}</span>
                  </div>
                </div>

                {/* Stock alert progress */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-400">STOCK REMAINING</span>
                    <span className={med.remainingTablets <= 5 ? 'text-rose-500' : 'text-slate-600'}>
                      {med.remainingTablets} / {med.quantity}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        med.remainingTablets <= 5 ? 'bg-danger' : 'bg-secondary'
                      }`}
                      style={{ width: `${(med.remainingTablets / med.quantity) * 100}%` }}
                    />
                  </div>
                  {med.remainingTablets <= 5 && (
                    <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Critical Low Stock! Refill.
                    </span>
                  )}
                </div>
              </CardContent>

              {/* Card Footer Actions */}
              <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
                <Button
                  onClick={() => setSelectedMed(med)}
                  variant="ghost"
                  size="sm"
                  className="p-1 text-slate-500 hover:text-slate-900"
                  title="View Details"
                >
                  <Eye className="w-4.5 h-4.5" />
                </Button>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleToggleStatus(med)}
                    variant="outline"
                    size="sm"
                    className="text-xs px-2.5 py-1 font-semibold"
                  >
                    {med.status === 'active' ? 'Suspend' : 'Activate'}
                  </Button>
                  <Button
                    onClick={() => setDeleteConfirmId(med.id)}
                    variant="ghost"
                    size="sm"
                    className="p-1 text-rose-500 hover:bg-rose-50"
                    title="Delete"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        // TABLE VIEW
        <Card className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px] text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-extrabold uppercase text-[10px] tracking-wider select-none">
                <th className="p-4">Name</th>
                <th className="p-4">Frequency</th>
                <th className="p-4">Scheduled Times</th>
                <th className="p-4">Instructions</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedMeds.map(med => (
                <tr key={med.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-blue-50 text-primary border border-blue-100 rounded-lg shrink-0">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{med.name}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">{med.type} &bull; {med.dosage}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-600">{med.frequency}</td>
                  <td className="p-4 font-semibold text-slate-600">{med.reminderTimes.join(', ')}</td>
                  <td className="p-4">
                    <Badge variant="neutral">{med.foodTiming}</Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold text-xs ${med.remainingTablets <= 5 ? 'text-rose-500 font-bold' : 'text-slate-600'}`}>
                        {med.remainingTablets} left
                      </span>
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${med.remainingTablets <= 5 ? 'bg-danger' : 'bg-secondary'}`}
                          style={{ width: `${(med.remainingTablets / med.quantity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={med.status === 'active' ? 'secondary' : 'neutral'}>
                      {med.status === 'active' ? 'Active' : 'Suspended'}
                    </Badge>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        onClick={() => setSelectedMed(med)}
                        variant="ghost"
                        size="sm"
                        className="p-1.5 text-slate-500 hover:text-slate-900"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleToggleStatus(med)}
                        variant="outline"
                        size="sm"
                        className="text-xs px-2.5 py-1 font-semibold"
                      >
                        {med.status === 'active' ? 'Suspend' : 'Activate'}
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirmId(med.id)}
                        variant="ghost"
                        size="sm"
                        className="p-1.5 text-rose-500 hover:bg-rose-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-2 px-1">
          <span className="text-xs font-semibold text-slate-500 select-none">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredMeds.length)} of {filteredMeds.length} items
          </span>
          <div className="flex gap-2 shrink-0">
            <Button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              variant="outline"
              size="sm"
              className="p-1 text-slate-500 hover:text-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="px-3 py-1 text-xs font-bold text-slate-700 bg-slate-100 rounded-md select-none flex items-center">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              variant="outline"
              size="sm"
              className="p-1 text-slate-500 hover:text-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* VIEW DETAILS MODAL */}
      <Modal
        isOpen={!!selectedMed}
        onClose={() => setSelectedMed(null)}
        title="Medication Profile"
        size="md"
      >
        {selectedMed && (
          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary border border-blue-100 flex items-center justify-center shrink-0">
                  <Pill className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-lg font-black text-slate-800 leading-none">{selectedMed.name}</h3>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">{selectedMed.type} &bull; {selectedMed.dosage}</span>
                </div>
              </div>
              <Badge variant={selectedMed.status === 'active' ? 'secondary' : 'neutral'}>
                {selectedMed.status === 'active' ? 'Active Schedule' : 'Suspended'}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Frequency</span>
                <span className="text-sm font-semibold text-slate-700">{selectedMed.frequency}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Reminder Times</span>
                <span className="text-sm font-semibold text-slate-700">{selectedMed.reminderTimes.join(', ')}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Food Intake Instructions</span>
                <span className="text-sm font-semibold text-slate-700">{selectedMed.foodTiming}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Stock Remaining</span>
                <span className={`text-sm font-bold ${selectedMed.remainingTablets <= 5 ? 'text-rose-500' : 'text-slate-700'}`}>
                  {selectedMed.remainingTablets} of {selectedMed.quantity} tablets
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Start Date</span>
                <span className="text-sm font-semibold text-slate-700">{selectedMed.startDate}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">End Date</span>
                <span className="text-sm font-semibold text-slate-700">{selectedMed.endDate}</span>
              </div>
            </div>

            {selectedMed.notes && (
              <div className="flex flex-col gap-1 bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Physician Notes / Warnings</span>
                <p className="text-xs text-slate-600 leading-normal">{selectedMed.notes}</p>
              </div>
            )}

            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-slate-100">
              <Button onClick={() => { handleToggleStatus(selectedMed); setSelectedMed(null); }} variant="outline" size="sm" className="font-semibold text-xs">
                {selectedMed.status === 'active' ? 'Suspend Schedule' : 'Activate Schedule'}
              </Button>
              <Button onClick={() => setDeleteConfirmId(selectedMed.id)} variant="danger" size="sm" className="font-semibold text-xs">
                Delete Medication
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* CONFIRM DELETE MODAL */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Deletion"
        size="sm"
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center shrink-0">
            <Trash2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Are you absolutely sure?</h3>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">
              This action cannot be undone. It will remove the medication schedule and delete all history logs from your records.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
            <Button onClick={() => setDeleteConfirmId(null)} variant="outline" className="font-semibold text-xs">
              Cancel
            </Button>
            <Button onClick={() => handleDelete(deleteConfirmId!)} variant="danger" className="font-bold text-xs">
              Yes, Delete
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
