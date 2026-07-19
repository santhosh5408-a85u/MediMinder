import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import type { DrugInteraction } from '../types';
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle, Search, Info, Activity } from 'lucide-react';

export const DrugChecker: React.FC = () => {
  const { medicines, checkDrugInteraction } = useApp();

  const [med1, setMed1] = useState('');
  const [med2, setMed2] = useState('');
  const [result, setResult] = useState<DrugInteraction | null | undefined>(undefined);
  const [searched, setSearched] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!med1.trim() || !med2.trim()) {
      showToast('Please enter or select both medicine names.', 'error');
      return;
    }

    if (med1.trim().toLowerCase() === med2.trim().toLowerCase()) {
      showToast('Please select two different medications to check.', 'info');
      return;
    }

    const res = checkDrugInteraction(med1, med2);
    setResult(res);
    setSearched(true);
    if (res) {
      showToast(`Interaction result found: ${res.severity}`, res.severity === 'Danger' ? 'error' : 'info');
    } else {
      showToast('No known major interaction found between these two medications.', 'success');
    }
  };

  const setQuickCheck = (m1: string, m2: string) => {
    setMed1(m1);
    setMed2(m2);
    const res = checkDrugInteraction(m1, m2);
    setResult(res);
    setSearched(true);
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Drug Checker' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">
          Drug Interaction Checker
        </h1>
        <p className="text-xs md:text-sm text-slate-500">
          Check potential drug-to-drug interactions, side-effect overlaps, and safety recommendations powered by AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Form Panel */}
        <Card className="lg:col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              <span>Select Medications</span>
            </CardTitle>
            <CardDescription>Enter two medication names to verify compatibility</CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleCheck} className="flex flex-col gap-4 text-left">
              
              {/* Medicine 1 */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Medicine 1
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    list="med-list-1"
                    placeholder="e.g. Aspirin, Lisinopril"
                    value={med1}
                    onChange={(e) => setMed1(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
                  />
                  <datalist id="med-list-1">
                    {medicines.map(m => (
                      <option key={m.id} value={m.name} />
                    ))}
                    <option value="Ibuprofen" />
                    <option value="Aspirin" />
                    <option value="Lisinopril" />
                    <option value="Potassium Supplement" />
                    <option value="Metformin" />
                    <option value="Contrast Dye (Iodinated)" />
                  </datalist>
                </div>
              </div>

              {/* Medicine 2 */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Medicine 2
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    list="med-list-2"
                    placeholder="e.g. Ibuprofen, Potassium"
                    value={med2}
                    onChange={(e) => setMed2(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 dark:text-slate-200"
                  />
                  <datalist id="med-list-2">
                    {medicines.map(m => (
                      <option key={m.id} value={m.name} />
                    ))}
                    <option value="Ibuprofen" />
                    <option value="Aspirin" />
                    <option value="Lisinopril" />
                    <option value="Potassium Supplement" />
                    <option value="Metformin" />
                    <option value="Contrast Dye (Iodinated)" />
                  </datalist>
                </div>
              </div>

              <Button type="submit" variant="primary" fullWidth className="font-bold py-2.5 mt-2 gap-2">
                <Shield className="w-4 h-4" />
                <span>Check Interaction</span>
              </Button>

            </form>

            {/* Quick Test Presets */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2 text-left">
              <span className="text-[10px] font-extrabold uppercase text-slate-400">Quick Test Pairs</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setQuickCheck('Aspirin', 'Ibuprofen')}
                  className="px-2.5 py-1 text-xs rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border border-amber-200/50 hover:bg-amber-100 font-semibold transition-colors cursor-pointer"
                >
                  Aspirin + Ibuprofen
                </button>
                <button
                  onClick={() => setQuickCheck('Lisinopril', 'Potassium Supplement')}
                  className="px-2.5 py-1 text-xs rounded-md bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200/50 hover:bg-rose-100 font-semibold transition-colors cursor-pointer"
                >
                  Lisinopril + Potassium
                </button>
                <button
                  onClick={() => setQuickCheck('Metformin', 'Contrast Dye (Iodinated)')}
                  className="px-2.5 py-1 text-xs rounded-md bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200/50 hover:bg-rose-100 font-semibold transition-colors cursor-pointer"
                >
                  Metformin + Contrast
                </button>
                <button
                  onClick={() => setQuickCheck('Lisinopril', 'Vitamin D3')}
                  className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 hover:bg-emerald-100 font-semibold transition-colors cursor-pointer"
                >
                  Lisinopril + Vitamin D3
                </button>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Right Interaction Results Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          
          {!searched ? (
            <Card className="p-12 flex flex-col items-center justify-center text-center text-slate-400 h-full border-dashed">
              <Shield className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-3" />
              <h3 className="font-bold text-slate-700 dark:text-slate-300 text-base">Ready to Check Interactions</h3>
              <p className="text-xs text-slate-400 max-w-sm mt-1">
                Enter two drugs on the left or select a quick test pair to analyze safety, severity warnings, and clinician recommendations.
              </p>
            </Card>
          ) : result === null ? (
            /* Safe Result Card */
            <Card className="border-l-4 border-l-emerald-500 shadow-md p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-100 dark:border-emerald-900 shrink-0">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-2 text-left">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-bold text-xs uppercase px-3 py-1">
                      Safe &bull; No High Risk Detected
                    </Badge>
                  </div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    {med1} & {med2}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    No documented high-severity clinical drug interactions were identified between <strong>{med1}</strong> and <strong>{med2}</strong> in our AI pharmaceutical database.
                  </p>
                  
                  <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-emerald-500" />
                      <span>General Recommendation</span>
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      You can take these medications according to their standard prescribed schedule. Always ensure to follow meal instructions specified in your medication list.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ) : result ? (
            /* Warning / Danger Result Card */
            <Card className={`border-l-4 ${result.severity === 'Danger' ? 'border-l-rose-500' : 'border-l-amber-500'} shadow-md p-6`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full shrink-0 ${
                  result.severity === 'Danger' 
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 border border-rose-100 dark:border-rose-900' 
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-100 dark:border-amber-900'
                }`}>
                  {result.severity === 'Danger' ? <ShieldAlert className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
                </div>

                <div className="flex flex-col gap-3 text-left">
                  <div className="flex items-center gap-2">
                    <Badge variant={result.severity === 'Danger' ? 'danger' : 'accent'} className="font-bold text-xs uppercase px-3 py-1">
                      {result.severity} &bull; Interaction Detected
                    </Badge>
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    {result.med1} + {result.med2}
                  </h2>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Clinical Impact & Mechanism:</span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {result.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex flex-col gap-1.5">
                    <span className={`text-xs font-bold flex items-center gap-1.5 ${
                      result.severity === 'Danger' ? 'text-rose-600' : 'text-amber-600'
                    }`}>
                      <Info className="w-4 h-4" />
                      <span>Action Recommendation</span>
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-normal">
                      {result.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ) : null}

          {/* Safety Disclaimer Banner */}
          <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 text-slate-600 dark:text-slate-400 text-xs flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Medical Disclaimer:</strong> This drug interaction checker provides AI-assisted guidance based on standardized pharmaceutical interaction databases. It does not replace professional medical advice. Consult your physician or pharmacist before altering any prescribed medication schedule.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
