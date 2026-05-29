

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // Match your context path

export default function ForgotPasswordForm({ onBackToLogin }) {
  const { sendResetOTP, verifyResetOTP, submitNewPassword } = useAuth();
  
  // Lifecycle steps: 'REQUEST_EMAIL' | 'VERIFY_PIN' | 'NEW_PASSWORD' | 'SUCCESS'
  const [viewState, setViewState] = useState('REQUEST_EMAIL');
  
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Step 1: Request 6-digit PIN code via email
  const handleRequestOTP = async (e) => {
    e.preventDefault();
    if (!email) return setError('Please enter your administrator email.');
    
    setError('');
    setLoading(true);
    try {
      const data = await sendResetOTP(email);
      setMessage(data.message);
      setViewState('VERIFY_PIN');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to dispatch security code.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Validate digits entered by user
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) return setError('Please enter a valid 6-digit numeric PIN.');

    setError('');
    setLoading(true);
    try {
      await verifyResetOTP(email, otp);
      setError('');
      setViewState('NEW_PASSWORD');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid or expired security token.');
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Write new password hash string to backend database
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) return setError('Security passwords must be at least 6 characters.');
    if (newPassword !== confirmPassword) return setError('Passwords do not match.');

    setError('');
    setLoading(true);
    try {
      await submitNewPassword(email, newPassword);
      setViewState('SUCCESS');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to commit new passkey configuration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-800">
      <h2 className="text-2xl font-bold text-center text-blue-500 mb-2">Console Access Recovery</h2>
      
      {error && (
        <div className="p-3 mb-4 text-sm bg-red-900/50 border border-red-500/50 text-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* STEP 1: INPUT EMAIL VIEW */}
      {viewState === 'REQUEST_EMAIL' && (
        <form onSubmit={handleRequestOTP} className="space-y-4">
          <p className="text-sm text-slate-400">Enter your monitoring terminal email. A 6-digit cryptographic PIN will be sent to confirm ownership.</p>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Admin Email</label>
            <input 
              type="email" 
              className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-white"
              placeholder="boss@security-ops.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-lg transition duration-200 disabled:opacity-50">
            {loading ? 'Dispatching PIN...' : 'Send Verification Code'}
          </button>
        </form>
      )}

      {/* STEP 2: VERIFY OTP CODE PIN GRID VIEW */}
      {viewState === 'VERIFY_PIN' && (
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <p className="text-sm text-emerald-400 font-medium">{message}</p>
          <p className="text-sm text-slate-400">Type the 6 numeric characters from your inbox below:</p>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">6-Digit PIN</label>
            <input 
              type="text" 
              maxLength="6"
              className="w-full p-3 tracking-[1em] text-center font-mono text-xl bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-sky-400"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Strips out any non-numeric letters
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-lg transition duration-200 disabled:opacity-50">
            {loading ? 'Checking Signature...' : 'Confirm Identity'}
          </button>
        </form>
      )}

      {/* STEP 3: RESET PASSKEY VIEW */}
      {viewState === 'NEW_PASSWORD' && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <p className="text-sm text-slate-400">Identity confirmed. Establish a secure new administrative passkey below.</p>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">New Password</label>
            <input 
              type="password" 
              className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-white"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Confirm New Password</label>
            <input 
              type="password" 
              className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-white"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 font-semibold rounded-lg transition duration-200 disabled:opacity-50">
            {loading ? 'Overriding Hash...' : 'Update Password'}
          </button>
        </form>
      )}

      {/* STEP 4: SUCCESS CONFIRMATION VIEW */}
      {viewState === 'SUCCESS' && (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-900/30 border border-emerald-500 text-emerald-400 text-xl font-bold">
            ✓
          </div>
          <p className="text-sm text-slate-300">Your surveillance console password has been reset successfully. You can now access your tracking terminal nodes using your new credentials.</p>
          <button onClick={onBackToLogin} className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 font-semibold rounded-lg transition duration-200">
            Return to Login Card
          </button>
        </div>
      )}

      {viewState !== 'SUCCESS' && (
        <button 
          onClick={onBackToLogin}
          className="w-full mt-4 text-xs text-slate-500 hover:text-slate-400 text-center block focus:outline-none transition duration-150"
        >
          Cancel and return to login
        </button>
      )}
      
    </div>
  );
}