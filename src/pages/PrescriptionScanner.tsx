import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { showToast } from '../components/ui/Toast';
import { Scan, Upload, Camera, Loader2, Sparkles, FileText, PlusCircle } from 'lucide-react';

export const PrescriptionScanner: React.FC = () => {
  const navigate = useNavigate();
  const { importScannedPrescription } = useApp();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResults, setScannedResults] = useState<Array<{
    selected: boolean;
    name: string;
    dosage: string;
    frequency: 'Daily' | 'Bi-daily' | 'Weekly';
    foodTiming: 'Before Food' | 'After Food' | 'With Food';
    quantity: number;
  }> | null>(null);

  // Drag and drop handlers
  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please upload a valid image file (JPG, PNG, WEBP).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      runMockOcrScan();
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const runMockOcrScan = () => {
    setIsScanning(true);
    setScannedResults(null);

    // Simulate OCR processing delay
    setTimeout(() => {
      setIsScanning(false);
      setScannedResults([
        {
          selected: true,
          name: 'Amoxicillin Trihydrate',
          dosage: '500mg',
          frequency: 'Daily',
          foodTiming: 'After Food',
          quantity: 21
        },
        {
          selected: true,
          name: 'Paracetamol',
          dosage: '650mg',
          frequency: 'Bi-daily',
          foodTiming: 'With Food',
          quantity: 15
        },
        {
          selected: true,
          name: 'Cetirizine HCl',
          dosage: '10mg',
          frequency: 'Daily',
          foodTiming: 'Before Food',
          quantity: 10
        }
      ]);
      showToast('Prescription scanned successfully! Review extracted items below.', 'success');
    }, 2000);
  };

  const toggleSelect = (index: number) => {
    if (!scannedResults) return;
    const updated = [...scannedResults];
    updated[index].selected = !updated[index].selected;
    setScannedResults(updated);
  };

  const handleImport = () => {
    if (!scannedResults) return;
    const selectedMeds = scannedResults.filter(item => item.selected);
    if (selectedMeds.length === 0) {
      showToast('Please select at least one medication to import.', 'error');
      return;
    }

    importScannedPrescription(selectedMeds);
    showToast(`Imported ${selectedMeds.length} prescription medications to your schedule!`, 'success');
    navigate('/medicines');
  };

  return (
    <div className="flex flex-col gap-6 py-2 select-none">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left">
        <Breadcrumb items={[{ label: 'Prescription Scanner' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">
          AI Prescription Scanner
        </h1>
        <p className="text-xs md:text-sm text-slate-500">
          Upload or take a photo of your paper prescription to automatically extract medicine names, dosages, and timings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Upload Box */}
        <Card className="shadow-md flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scan className="w-5 h-5 text-primary" />
              <span>Upload Prescription Photo</span>
            </CardTitle>
            <CardDescription>Drag and drop image or capture with camera</CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            
            {!imagePreview ? (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer min-h-[260px]"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <Upload className="w-7 h-7" />
                </div>
                
                <h3 className="font-bold text-slate-800 dark:text-white text-base">
                  Drag and drop prescription image here
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mt-1">
                  Supports PNG, JPG, or WEBP prescription scans up to 10MB.
                </p>

                <div className="flex items-center gap-3 mt-5">
                  <label className="cursor-pointer">
                    <Button variant="primary" size="sm" className="font-bold gap-2 pointer-events-none">
                      <FileText className="w-4 h-4" />
                      <span>Browse File</span>
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  <Button
                    onClick={() => {
                      // Simulate camera scan
                      setImagePreview('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=60');
                      runMockOcrScan();
                    }}
                    variant="outline"
                    size="sm"
                    className="font-bold gap-2"
                  >
                    <Camera className="w-4 h-4 text-primary" />
                    <span>Use Camera</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex flex-col items-center justify-center max-h-[300px]">
                <img
                  src={imagePreview}
                  alt="Scanned Prescription"
                  className="w-full h-full object-cover max-h-[280px]"
                />
                
                {isScanning && (
                  <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center text-white gap-3 p-4">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    <span className="font-bold text-sm">Analyzing Prescription with OCR AI...</span>
                    <span className="text-xs text-slate-300">Extracting medication names, dosages, and refill quantities</span>
                  </div>
                )}

                <button
                  onClick={() => {
                    setImagePreview(null);
                    setScannedResults(null);
                  }}
                  className="absolute top-3 right-3 bg-slate-900/80 hover:bg-slate-900 text-white p-1.5 rounded-lg text-xs font-semibold backdrop-blur-xs cursor-pointer"
                >
                  Change Photo
                </button>
              </div>
            )}

          </CardContent>
        </Card>

        {/* OCR Result Card */}
        <Card className="shadow-md flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <span>Extracted Medication Schedule</span>
            </CardTitle>
            <CardDescription>Verify detected items before importing to schedule</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col gap-4 text-left">
            {!scannedResults && !isScanning && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 border-dashed border-2 border-slate-100 dark:border-slate-800/80 rounded-xl">
                <Scan className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-2" />
                <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">No Scan Results Yet</span>
                <span className="text-xs text-slate-400 mt-1">Upload a prescription on the left to start AI OCR detection.</span>
              </div>
            )}

            {isScanning && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center animate-pulse">
                  <Scan className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-200">Extracting Text & Entities...</span>
              </div>
            )}

            {scannedResults && (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                  <span>Detected {scannedResults.length} Medications</span>
                  <span className="text-primary font-bold">Select items to import</span>
                </div>

                {scannedResults.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => toggleSelect(idx)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      item.selected
                        ? 'border-primary bg-primary/5 dark:bg-primary/10'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => {}}
                        className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary cursor-pointer"
                      />
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 dark:text-white text-sm">
                          {item.name}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold mt-0.5">
                          Dosage: {item.dosage} &bull; {item.foodTiming} &bull; {item.frequency}
                        </span>
                      </div>
                    </div>

                    <Badge variant="secondary" className="text-[10px] font-bold">
                      Qty: {item.quantity}
                    </Badge>
                  </div>
                ))}

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 mt-2">
                  <Button
                    onClick={handleImport}
                    variant="primary"
                    className="font-bold text-xs gap-2 py-2.5 px-5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Import Selected Medicines</span>
                  </Button>
                </div>
              </div>
            )}

          </CardContent>
        </Card>

      </div>

    </div>
  );
};
