import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import type { Caregiver } from '../types';
import { Phone, Mail, UserPlus, Edit2, Trash2, Send, Bell } from 'lucide-react';

export const CaregiverPage: React.FC = () => {
  const { caregivers, addCaregiver, updateCaregiver, deleteCaregiver } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCg, setEditingCg] = useState<Caregiver | null>(null);

  const [formData, setFormData] = useState<{
    name: string;
    relationship: Caregiver['relationship'];
    phone: string;
    email: string;
    notificationEnabled: boolean;
    emergencyContact: boolean;
  }>({
    name: '',
    relationship: 'Doctor',
    phone: '',
    email: '',
    notificationEnabled: true,
    emergencyContact: false
  });

  const handleOpenAdd = () => {
    setEditingCg(null);
    setFormData({
      name: '',
      relationship: 'Doctor',
      phone: '',
      email: '',
      notificationEnabled: true,
      emergencyContact: false
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cg: Caregiver) => {
    setEditingCg(cg);
    setFormData({
      name: cg.name,
      relationship: cg.relationship,
      phone: cg.phone,
      email: cg.email,
      notificationEnabled: cg.notificationEnabled,
      emergencyContact: cg.emergencyContact
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    if (editingCg) {
      updateCaregiver({
        ...formData,
        id: editingCg.id
      });
      showToast('Caregiver profile updated.', 'info');
    } else {
      addCaregiver(formData);
      showToast('New caregiver added successfully!', 'success');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    deleteCaregiver(id);
    showToast(`Removed ${name} from caregivers list.`, 'info');
  };

  const handleSendInvite = (_name: string, email: string) => {
    showToast(`Caregiver portal invite email sent to ${email}`, 'success');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1.5 text-left">
          <Breadcrumb items={[{ label: 'Caregivers' }]} />
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">
            Caregiver Network
          </h1>
          <p className="text-xs md:text-sm text-slate-500">
            Connect family members, doctors, and nurses to receive instant adherence updates and missed-dose alerts.
          </p>
        </div>

        <Button onClick={handleOpenAdd} variant="primary" className="font-bold gap-2">
          <UserPlus className="w-4 h-4" />
          <span>Add Caregiver</span>
        </Button>
      </div>

      {/* Grid of Caregivers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {caregivers.map(cg => (
          <Card key={cg.id} className="hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <CardContent className="p-5 flex flex-col gap-4 text-left">
              
              {/* Caregiver Name & Relationship */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-secondary border border-emerald-100 dark:border-emerald-900 flex items-center justify-center font-bold text-lg shrink-0">
                    {cg.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 dark:text-white text-base leading-tight">
                      {cg.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 mt-0.5">
                      {cg.relationship}
                    </span>
                  </div>
                </div>

                {cg.emergencyContact && (
                  <Badge variant="danger" className="text-[9px] uppercase font-bold py-0.5 px-2">
                    Emergency Contact
                  </Badge>
                )}
              </div>

              {/* Contact Info */}
              <div className="flex flex-col gap-2 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{cg.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold truncate">
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">{cg.email}</span>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="flex items-center justify-between text-xs font-semibold pt-1">
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <Bell className={`w-3.5 h-3.5 ${cg.notificationEnabled ? 'text-emerald-500' : 'text-slate-400'}`} />
                  <span>Notifications: <strong>{cg.notificationEnabled ? 'Enabled' : 'Disabled'}</strong></span>
                </div>
              </div>

            </CardContent>

            {/* Actions */}
            <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
              <Button
                onClick={() => handleSendInvite(cg.name, cg.email)}
                variant="ghost"
                size="sm"
                className="text-xs font-bold text-primary hover:bg-primary/5 gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Invite Portal</span>
              </Button>

              <div className="flex gap-1">
                <Button
                  onClick={() => handleOpenEdit(cg)}
                  variant="ghost"
                  size="sm"
                  className="p-1.5 text-slate-500 hover:text-slate-900"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleDelete(cg.id, cg.name)}
                  variant="ghost"
                  size="sm"
                  className="p-1.5 text-rose-500 hover:bg-rose-50"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCg ? 'Edit Caregiver Profile' : 'Add New Caregiver'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          
          <Input
            label="Caregiver Full Name"
            placeholder="e.g. Dr. Sarah Jenkins"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Relationship"
              value={formData.relationship}
              onChange={(e) => setFormData({ ...formData, relationship: e.target.value as Caregiver['relationship'] })}
              options={[
                { value: 'Doctor', label: 'Doctor / Physician' },
                { value: 'Spouse', label: 'Spouse' },
                { value: 'Child', label: 'Child' },
                { value: 'Parent', label: 'Parent' },
                { value: 'Sibling', label: 'Sibling' },
                { value: 'Friend', label: 'Friend' }
              ]}
            />
            <Input
              label="Phone Number"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <Input
            label="Email Address"
            type="email"
            placeholder="caregiver@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <div className="flex flex-col gap-3 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.notificationEnabled}
                onChange={(e) => setFormData({ ...formData, notificationEnabled: e.target.checked })}
                className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Send automatic SMS/Email notifications on missed doses
              </span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.emergencyContact}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.checked })}
                className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
                Designate as Primary Emergency Contact
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-2">
            <Button type="button" onClick={() => setIsModalOpen(false)} variant="outline" size="sm" className="font-semibold text-xs">
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" className="font-bold text-xs">
              {editingCg ? 'Save Changes' : 'Add Caregiver'}
            </Button>
          </div>

        </form>
      </Modal>

    </div>
  );
};
