import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import logo from '@/assets/images/sixtus_tech_hub_logo_1783582131935.jpg';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      if (error.message.toLowerCase().includes('failed to fetch')) {
        setError('Failed to connect to Supabase. Please check if your Supabase environment variables (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY) are added on Netlify and that you re-deployed your site, or verify that your Supabase project is active (unpaused).');
      } else if (error.message.toLowerCase().includes('invalid api key')) {
        setError('Invalid Supabase API Key. Your VITE_SUPABASE_ANON_KEY or VITE_SUPABASE_URL environment variables on Netlify are missing or incorrect.');
      } else {
        setError(error.message);
      }
    } else {
      localStorage.removeItem('local_admin_auth');
      navigate('/admin');
    }
    setLoading(false);
  };

  const handleEmergencyLogin = () => {
    localStorage.setItem('local_admin_auth', 'true');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-light dark:bg-navy flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-navy/80 glassmorphism p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
        
        <div className="text-center mb-8">
          <img src={logo} alt="Logo" className="w-16 h-16 rounded-xl mx-auto mb-4" />
          <h2 className="text-2xl font-heading font-bold text-navy dark:text-white">Admin Access</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Sign in to manage your portfolio</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100 space-y-2">
            <p className="font-semibold">{error}</p>
            {error.toLowerCase().includes('api key') && (
              <div className="bg-white/80 p-3 rounded-lg text-xs text-gray-700 space-y-1">
                <p className="font-bold text-gray-900">How to fix "Invalid API key":</p>
                <ol className="list-decimal list-inside space-y-0.5">
                  <li>Go to <strong>Supabase Dashboard &gt; Project Settings &gt; API</strong></li>
                  <li>Copy your <code>anon</code> <code>public</code> key</li>
                  <li>In Netlify, set <code>VITE_SUPABASE_ANON_KEY</code> and <code>VITE_SUPABASE_URL</code></li>
                  <li>Re-deploy your Netlify site</li>
                </ol>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white"
                placeholder="greatezirim8@gmail.com"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-white/10 text-center">
          <button
            type="button"
            onClick={handleEmergencyLogin}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-white underline cursor-pointer transition-colors"
          >
            Bypass Supabase & Enter Local Admin Dashboard Mode
          </button>
        </div>
      </div>
    </div>
  );
}
