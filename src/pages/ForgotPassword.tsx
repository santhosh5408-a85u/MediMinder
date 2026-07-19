import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { showToast } from '../components/ui/Toast';

export const ForgotPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: ''
    }
  });

  const onSubmit = (_data: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
      showToast('Reset instructions sent to your email!', 'info');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 select-none relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5 -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-6 md:p-8 flex flex-col gap-6"
      >
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-2">
          <Link to="/" className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-extrabold text-xl shadow-sm mb-2">
            M
          </Link>
          <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white">Recover Password</h2>
          <p className="text-xs md:text-sm text-slate-400">Enter your email and we'll send reset instructions</p>
        </div>

        {/* Form */}
        {!sent ? (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
            />

            <Button type="submit" variant="primary" fullWidth isLoading={isLoading} className="py-2.5 font-bold mt-2">
              Send Reset Link
            </Button>
          </form>
        ) : (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5M12 14v6m-3-3h6" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-slate-600">
              We have sent a link to recover your account credentials. Please check your inbox and spam folders.
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-4">
          <Link to="/login" className="font-semibold text-primary hover:text-primary-hover">
            Back to Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
