import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApi } from '../hooks/useApi';
import { Skeleton } from '../components/Skeleton';  // See below

export function Dashboard() {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [html, setHtml] = useState('<p>Test email</p>');
  const [otpEmail, setOtpEmail] = useState('');
  const [verifyEmail, setVerifyEmail] = useState('');
  const [verifyOtp, setVerifyOtp] = useState('');
  const [apiKey, setApiKey] = useState('');  // For Web3 testing

  const { post, loading, error } = useApi();

  const handleSendEmail = async () => {
    await post('/send-email', { to, subject, html }, apiKey);
    alert('Email sent!');
  };

  const handleSendOtp = async () => {
    await post('/send-otp', { email: otpEmail }, apiKey);
    alert('OTP sent!');
  };

  const handleVerifyOtp = async () => {
    const res = await post('/verify-otp', { email: verifyEmail, otp: verifyOtp }, apiKey);
    alert(res.success ? 'Verified!' : 'Invalid OTP');
  };

  if (loading) return <Skeleton />;  // Placeholder skeleton

  return (
    <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        {error && <div className="text-red-600 p-4 bg-red-50 dark:bg-red-900/20 rounded">{error}</div>}
        
        {/* Send Email Form */}
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Send Email</h3>
            <div className="grid grid-cols-1 gap-6">
              <input type="email" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} className="input" />
              <input type="text" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="input" />
              <textarea placeholder="HTML Body" value={html} onChange={(e) => setHtml(e.target.value)} className="input h-24" />
              <input type="text" placeholder="API Key (optional)" value={apiKey} onChange={(e) => setApiKey(e.target.value)} className="input" />
              <button onClick={handleSendEmail} disabled={loading} className="btn-primary">
                Send
              </button>
            </div>
          </div>
        </div>

        {/* OTP Forms */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium mb-4">Send OTP</h3>
              <input type="email" placeholder="Email" value={otpEmail} onChange={(e) => setOtpEmail(e.target.value)} className="input mb-4 w-full" />
              <button onClick={handleSendOtp} disabled={loading} className="btn-primary">Send OTP</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium mb-4">Verify OTP</h3>
              <input type="email" placeholder="Email" value={verifyEmail} onChange={(e) => setVerifyEmail(e.target.value)} className="input mb-2 w-full" />
              <input type="text" placeholder="OTP" value={verifyOtp} onChange={(e) => setVerifyOtp(e.target.value)} className="input mb-4 w-full" />
              <button onClick={handleVerifyOtp} disabled={loading} className="btn-primary">Verify</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Utility classes in globals.css or inline
const inputClass = 'appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white';
const btnPrimary = 'w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50';