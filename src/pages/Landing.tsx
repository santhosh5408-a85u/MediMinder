import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import {
  Shield,
  Clock,
  Sparkles,
  Heart,
  ChevronDown,
  ArrowRight,
  Pill,
  Users,
  Eye,
  LineChart
} from 'lucide-react';

interface FeatureCard {
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
  color: string;
}

interface FAQItem {
  q: string;
  a: string;
}

export const Landing: React.FC = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const features: FeatureCard[] = [
    {
      title: 'Smart Reminders',
      desc: 'Set custom dosage timings with meal associations and receive rich notifications.',
      icon: Clock,
      color: 'bg-blue-500/10 text-blue-500 border-blue-200'
    },
    {
      title: 'AI Health Companion',
      desc: 'Get smart intake tips, medication motivation booster cards, and answer medication queries.',
      icon: Sparkles,
      color: 'bg-emerald-500/10 text-emerald-500 border-emerald-200'
    },
    {
      title: 'Drug Interaction Checker',
      desc: 'Verify if multiple medications are safe to take together with our instant compatibility database.',
      icon: Shield,
      color: 'bg-amber-500/10 text-amber-500 border-amber-200'
    },
    {
      title: 'Prescription Scanner',
      desc: 'Simply drag and drop or upload a photo of your prescription to import medications instantly using OCR.',
      icon: Eye,
      color: 'bg-indigo-500/10 text-indigo-500 border-indigo-200'
    },
    {
      title: 'Caregiver Notifications',
      desc: 'Keep doctors or spouses updated. Send automated SMS or email reports if critical doses are missed.',
      icon: Users,
      color: 'bg-rose-500/10 text-rose-500 border-rose-200'
    },
    {
      title: 'Adherence Analytics',
      desc: 'View weekly progress charts, streak counters, and heatmaps to stay on top of your health goals.',
      icon: LineChart,
      color: 'bg-cyan-500/10 text-cyan-500 border-cyan-200'
    }
  ];

  const faqs: FAQItem[] = [
    {
      q: 'How does the AI Assistant help me?',
      a: 'The AI Assistant answers questions about side effects, explains storage instructions, and provides context-specific tips (e.g., advising you to take fat-soluble vitamins with food). It also keeps you motivated to build solid habits!'
    },
    {
      q: 'Can I add multiple caregivers or doctors?',
      a: 'Yes! Under the Caregiver panel, you can add up to 6 caregiver records, designate doctors as emergency contacts, and toggle who receives emails or alerts regarding your adherence logs.'
    },
    {
      q: 'How does the Prescription Scanner work?',
      a: 'Our smart scanner simulates Optical Character Recognition (OCR). When you upload a prescription image, it scans and parses drug names, dosages, and quantity estimates. You can select what to import directly to your calendar.'
    },
    {
      q: 'Is my medication data secure?',
      a: 'Absolutely. MediMinder operates completely on-device for local client-side operations. All user inputs, profile details, and histories are securely stored inside your browser session.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-6 md:px-12">
        <Link to="/" className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
            M
          </div>
          <span className="font-extrabold tracking-tight text-slate-900 text-lg md:text-xl">
            MediMinder
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 transition-colors">
            Login
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm" className="font-bold text-xs">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col items-center text-center overflow-hidden">
        {/* Glow circles */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <Badge variant="secondary" className="px-3 py-1 mb-6 text-xs uppercase tracking-wider font-extrabold shadow-xs">
            🌟 Welcome to MediMinder 2.0
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl leading-[1.1] mb-6">
            AI-Powered Health Assistant. <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Never Miss a Dose Again.
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-500 max-w-xl mb-8 leading-relaxed">
            MediMinder keeps you, your family, and your doctors synchronized. Schedule complex prescriptions, check drug safety, and chat with our helpful AI medical companion.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" fullWidth className="font-bold gap-2">
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#features" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" fullWidth className="font-semibold">
                Learn More
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Mock dashboard showcase */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-20 w-full max-w-5xl rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white p-2 select-none"
        >
          <div className="bg-slate-900 rounded-xl overflow-hidden p-6 text-left text-white flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-white/50">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span>demo.mediminder.io/dashboard</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-extrabold">Active Schedule</span>
                <span className="text-2xl font-black text-emerald-400">12 Active Meds</span>
                <span className="text-[11px] text-white/60 mt-1">2 due in the next hour</span>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-extrabold">Weekly Adherence</span>
                <span className="text-2xl font-black text-primary">94.8% Score</span>
                <span className="text-[11px] text-white/60 mt-1">5-day streak maintained!</span>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-extrabold">AI Assistant Status</span>
                <span className="text-2xl font-black text-amber-400">AI Active</span>
                <span className="text-[11px] text-white/60 mt-1">"Take Vitamin D3 with fat-soluble meal"</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-28 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="primary" className="px-3 py-1 mb-4 text-xs font-extrabold uppercase">
              Powerful Features
            </Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Everything You Need to Track Your Prescriptions
            </h2>
            <p className="text-sm md:text-base text-slate-500 mt-4 leading-relaxed">
              Forget handwritten dosage charts. MediMinder automates schedules, runs safety checks, and logs data for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, _idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all duration-200"
                >
                  <div className={`p-3 rounded-xl border w-fit ${feature.color} mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="accent" className="px-3 py-1 mb-4 text-xs font-extrabold uppercase">
              Seamless Workflow
            </Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              How It Works in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[2px] bg-slate-200 -z-10" />

            {[
              {
                step: '01',
                title: 'Add Medications',
                desc: 'Input manually or scan your prescription image to pull medicine info instantly.'
              },
              {
                step: '02',
                title: 'Receive Reminders',
                desc: 'Get smart popups and notification reminders on your devices at scheduled times.'
              },
              {
                step: '03',
                title: 'Check Off Doses',
                desc: 'Confirm intake by marking taken. MediMinder auto-adjusts stock and records the date.'
              },
              {
                step: '04',
                title: 'Sync With Family',
                desc: 'Share live progress and critical adherence logs directly with caregivers and doctors.'
              }
            ].map(item => (
              <div key={item.step} className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-black text-lg shadow-sm">
                  {item.step}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-800 mb-1.5">{item.title}</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6 w-full flex flex-col md:flex-row gap-10 items-center justify-between">
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-[1.15]">
              Health Metrics that Help You Stay Consistent
            </h2>
            <p className="text-sm md:text-base text-slate-500 leading-relaxed">
              MediMinder focuses on creating positive visual feedback loops. You are motivated to continue taking your pills with score multipliers, streak meters, and caregiver check-ins that encourage health accountability.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-center gap-2.5 text-xs md:text-sm font-semibold text-slate-700">
                <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                <span>98% Patient Adherence Rates</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs md:text-sm font-semibold text-slate-700">
                <Shield className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Avoid Critical Drug Overlaps</span>
              </div>
            </div>
          </div>
          <div className="w-72 h-72 shrink-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center border border-white p-6 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/20 backdrop-blur-xs -z-10" />
            <div className="flex flex-col items-center justify-center text-center gap-3 bg-white p-5 rounded-xl shadow-md border border-slate-100">
              <Pill className="w-10 h-10 text-primary animate-pulse" />
              <span className="text-2xl font-black text-slate-800">Streak: 12 Days</span>
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-secondary bg-secondary/15 px-2 py-0.5 rounded-full border border-secondary/20">
                Super Active
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-6 w-full">
          <div className="text-center mb-16">
            <Badge variant="neutral" className="px-3 py-1 mb-4 text-xs font-extrabold uppercase">
              Any Questions?
            </Badge>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-sm md:text-base text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${faqOpen === idx ? 'transform rotate-180' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold text-lg">
              M
            </div>
            <span className="font-extrabold tracking-tight text-white text-lg">
              MediMinder
            </span>
          </div>
          
          <div className="flex gap-6 text-xs text-white/50">
            <Link to="/login" className="hover:text-white transition-colors">Login</Link>
            <Link to="/signup" className="hover:text-white transition-colors">Signup</Link>
            <span className="select-none">Privacy Policy</span>
            <span className="select-none">Terms of Service</span>
          </div>

          <p className="text-[10px] text-white/40">
            &copy; {new Date().getFullYear()} MediMinder. Hackathon project build.
          </p>
        </div>
      </footer>
    </div>
  );
};
