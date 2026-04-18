import React, { useState } from 'react';
import { X, LogIn, UserPlus, Mail, Lock, User as UserIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab: 'login' | 'signup';
  onLogin: (email: string, pass: string) => boolean;
  onSignup: (name: string, email: string, pass: string) => boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialTab, onLogin, onSignup }) => {
  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (tab === 'login') {
      if (!email || !password) return setError('Please fill in all fields.');
      if (onLogin(email, password)) {
        setSuccess('Welcome back! Logging in...');
        setTimeout(onClose, 1000);
      } else {
        setError('Invalid email or password.');
      }
    } else {
      if (!name || !email || !password || !confirmPassword) return setError('Please fill in all fields.');
      if (password.length < 6) return setError('Password must be at least 6 characters.');
      if (password !== confirmPassword) return setError('Passwords do not match.');
      if (onSignup(name, email, password)) {
        setSuccess('Account created! Welcome aboard.');
        setTimeout(onClose, 1000);
      } else {
        setError('Email already registered.');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg/80 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-surface border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-muted hover:text-white transition-colors">
              <X size={20} />
            </button>

            <div className="flex gap-2 p-1 bg-bg rounded-xl mb-8">
              <button
                onClick={() => { setTab('login'); setError(''); setSuccess(''); }}
                className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${tab === 'login' ? 'bg-primary text-bg shadow-lg' : 'text-muted hover:text-white'}`}
              >
                Login
              </button>
              <button
                onClick={() => { setTab('signup'); setError(''); setSuccess(''); }}
                className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${tab === 'signup' ? 'bg-primary text-bg shadow-lg' : 'text-muted hover:text-white'}`}
              >
                Sign Up
              </button>
            </div>

            <div className="mb-8">
              <h2 className="font-head text-2xl font-bold mb-2">
                {tab === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-muted text-sm">
                {tab === 'login' ? 'Login to report and track civic issues.' : 'Join CivicConnect and make your city better.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3 animate-fade-up">
                  <AlertCircle size={18} /> {error}
                </div>
              )}
              {success && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm flex items-center gap-3 animate-fade-up">
                  <CheckCircle2 size={18} /> {success}
                </div>
              )}

              {tab === 'signup' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-bg border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="Rahul Sharma"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-bg border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-bg border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {tab === 'signup' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted uppercase tracking-wider">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-bg border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary w-full py-4 mt-4">
                {tab === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
                {tab === 'login' ? 'Login' : 'Create Account'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <p className="text-muted text-xs">
                Demo: <strong>admin@civic.com / admin123</strong> (Admin) <br />
                <strong>user@civic.com / user123</strong> (User)
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
