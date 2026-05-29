

// import React, { useState } from 'react';
// import { Shield, ArrowRight, Mail, Lock, User, Loader2 } from 'lucide-react'; // Added User icon
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// export default function LandingPage() {
//   const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
//   const auth = useAuth();
//   const navigate = useNavigate();

//   // Guard against missing context in fallback environments
//   const isAuthenticated = auth?.isAuthenticated || false;

//   const handleConsoleAccess = (e) => {
//     e.preventDefault();
//     if (isAuthenticated) {
//       navigate('/dashboard');
//     } else {
//       setIsAuthModalOpen(true);
//     }
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-[#0B0F19]">
//       <header className="border-b border-gray-800 bg-[#0B0F19]/80 backdrop-blur sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//           <div className="flex items-center gap-2 font-bold text-lg tracking-wide text-white">
//             <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></span>
//             SmartSurveillance <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">CloudOps</span>
//           </div>

//           <nav className="flex items-center gap-6 text-sm font-medium text-gray-400">
//             <Link to="/" className="text-white hover:text-blue-400 transition-colors">Platform</Link>
//             <Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing & Billing</Link>
//             <button 
//               onClick={handleConsoleAccess}
//               className="px-4 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-500 transition-all flex items-center gap-1 font-medium"
//             >
//               {isAuthenticated ? 'Enter Console' : 'Go to Console'} <ArrowRight size={14} />
//             </button>
//           </nav>

//         </div>
//       </header>

//       <main className="flex-1 max-w-7xl mx-auto px-6 w-full flex flex-col justify-center py-20 relative">
//         {/* Subtle Ambient Blueprint Glow */}
//         <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

//           <div className="max-w-3xl z-10">
//             <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
//               Distributed Intelligence.<br />
//               <span className="text-blue-500">Edge-First Execution.</span>
//             </h1>
//             <p className="text-lg text-gray-400 leading-relaxed mb-8">
//               An advanced software architecture separating high-throughput local computer vision operations from lightweight, fortified cloud orchestration nodes.
//             </p>

//             <div className="flex flex-wrap gap-4">
//               <button 
//                 onClick={handleConsoleAccess}
//                 className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
//               >
//                 {isAuthenticated ? 'Open Secure Workspace' : 'Deploy Smart Workspace'} <ArrowRight size={18} />
//               </button>
//               <Link to="/pricing" className="px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold transition-all">
//                 View Licensing Tiers
//               </Link>
//             </div>
            
//         </div>
//       </main>

//       {/* DYNAMIC SIGN-IN & REGISTRATION OVERLAY */}
//       <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
//     </div>
//   );
// }

// function AuthModal({ isOpen, onClose }) {
//   const auth = useAuth();
//   const navigate = useNavigate();

//   const [isRegistering, setIsRegistering] = useState(false);
//   const [username, setUsername] = useState(''); // ◄ ADDED: Username state tracking hook
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   if (!isOpen) return null;

//   const login = auth?.login || (async () => { throw new Error("Backend authentication controller mapping missing"); });
//   const register = auth?.register || (async () => { throw new Error("Backend registration controller mapping missing"); });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setIsLoading(true);

//     try {
//       if (isRegistering) {
//         // ◄ UPDATED: Included username parameter in the outbound context action pipeline
//         await register(username.trim(), email.toLowerCase().trim(), password);
//         setIsRegistering(false);
//         setError('Operator profile provisioned! Proceeding with verification login.');
//       } else {
//         await login(email.toLowerCase().trim(), password);
//         onClose();
//         navigate('/dashboard');
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || err.message || 'Authentication framework link exception.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
//       <div className="w-full max-w-md bg-[#111622] border border-gray-800 rounded-2xl p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        
//         {/* Soft Close Cross */}
//         <button 
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 font-mono text-xs p-1"
//         >
//           [ESC]
//         </button>

//         {/* Brand Core Shield */}
//         <div className="flex justify-center mb-5">
//           <div className="w-11 h-11 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
//             <Shield size={22} />
//           </div>
//         </div>

//         <h3 className="text-lg font-bold text-center text-gray-100 tracking-tight">
//           {isRegistering ? 'Provision Admin Profile' : 'Secure Operator Console'}
//         </h3>
//         <p className="text-xs text-gray-500 text-center mt-1 mb-6">
//           {isRegistering ? 'Initialize new credentials inside database layer' : 'Provide authorized security access tokens'}
//         </p>

//         {error && (
//           <div className={`p-3 rounded-lg text-xs font-medium mb-4 text-center border ${
//             error.includes('provisioned') 
//               ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
//               : 'bg-red-500/10 border-red-500/20 text-red-400'
//           }`}>
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
          
//           {/* ◄ NEW: DYNAMIC USERNAME INPUT FIELD FOR REGISTRATION LAYER */}
//           {isRegistering && (
//             <div className="animate-in fade-in slide-in-from-top-2 duration-150">
//               <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Operator Name / Username</label>
//               <div className="relative">
//                 <User size={15} className="absolute left-3 top-3.5 text-gray-500" />
//                 <input 
//                   type="text" 
//                   required
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   placeholder="e.g., Victor"
//                   className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
//                 />
//               </div>
//             </div>
//           )}

//           <div>
//             <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Operator Identifier</label>
//             <div className="relative">
//               <Mail size={15} className="absolute left-3 top-3.5 text-gray-500" />
//               <input 
//                 type="email" 
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="admin@surveillance.local"
//                 className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Security Passkey</label>
//             <div className="relative">
//               <Lock size={15} className="absolute left-3 top-3.5 text-gray-500" />
//               <input 
//                 type="password" 
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••••••"
//                 className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/10"
//           >
//             {isLoading ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <>
//                 {isRegistering ? 'Register Cluster Administrator' : 'Establish Command Session'}
//                 <ArrowRight size={15} />
//               </>
//             )}
//           </button>
//         </form>

//         {/* Dynamic Context Rotator Link */}
//         <div className="mt-6 pt-5 border-t border-gray-800/60 text-center">
//           <button
//             onClick={() => {
//               setIsRegistering(!isRegistering);
//               setError('');
//             }}
//             className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
//           >
//             {isRegistering ? 'Already registered? Return to Authentication' : 'No operational account? Create admin profile'}
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }








import React, { useState } from 'react';
import { Shield, ArrowRight, Mail, Lock, User, Loader2, KeyRound, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LandingPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  // Guard against missing context in fallback environments
  const isAuthenticated = auth?.isAuthenticated || false;

  const handleConsoleAccess = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0B0F19]">
      <header className="border-b border-gray-800 bg-[#0B0F19]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-2 font-bold text-lg tracking-wide text-white">
            <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></span>
            SmartSurveillance <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">CloudOps</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-gray-400">
            <Link to="/" className="text-white hover:text-blue-400 transition-colors">Platform</Link>
            <Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing & Billing</Link>
            <button 
              onClick={handleConsoleAccess}
              className="px-4 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-500 transition-all flex items-center gap-1 font-medium"
            >
              {isAuthenticated ? 'Enter Console' : 'Go to Console'} <ArrowRight size={14} />
            </button>
          </nav>

        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-6 w-full flex flex-col justify-center py-20 relative">
        {/* Subtle Ambient Blueprint Glow */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-3xl z-10">
          <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            Distributed Intelligence.<br />
            <span className="text-blue-500">Edge-First Execution.</span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed mb-8">
            An advanced software architecture separating high-throughput local computer vision operations from lightweight, fortified cloud orchestration nodes.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleConsoleAccess}
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
            >
              {isAuthenticated ? 'Open Secure Workspace' : 'Deploy Smart Workspace'} <ArrowRight size={18} />
            </button>
            <Link to="/pricing" className="px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-semibold transition-all">
              View Licensing Tiers
            </Link>
          </div>
            
        </div>
      </main>

      {/* DYNAMIC SIGN-IN & REGISTRATION OVERLAY */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

function AuthModal({ isOpen, onClose }) {
  const auth = useAuth();
  const navigate = useNavigate();

  const [isRegistering, setIsRegistering] = useState(false);
  
  // --- NEW: PASSWORD RECOVERY STATE HOOKS ---
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoveryStep, setRecoveryStep] = useState(1); // 1: Email, 2: OTP Pin, 3: Password Reset

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const login = auth?.login || (async () => { throw new Error("Backend authentication controller mapping missing"); });
  const register = auth?.register || (async () => { throw new Error("Backend registration controller mapping missing"); });
  const sendResetOTP = auth?.sendResetOTP || (async () => { throw new Error("OTP send hook missing from Context"); });
  const verifyResetOTP = auth?.verifyResetOTP || (async () => { throw new Error("OTP verification hook missing from Context"); });
  const submitNewPassword = auth?.submitNewPassword || (async () => { throw new Error("Password write hook missing from Context"); });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');

  // --- NEW: FRONTEND VALIDATION GUARDRAILS ---
  if (isRegistering || (isRecovering && recoveryStep === 3)) {
    // Check length
    if (password.length < 8) {
      setError('Security password must be at least 8 characters long.');
      return;
    }
    // Check for at least one number
    if (!/\d/.test(password)) {
      setError('Password must contain at least one numeric digit (0-9).');
      return;
    }
    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      setError('Password must contain at least one uppercase letter (A-Z).');
      return;
    }
  }

  setIsLoading(true);
  try {
    // ... rest of your existing submit logic (register/login/recovery) ...
      if (isRecovering) {
        // --- PASSWORD RECOVERY SEQUENCE ---
        if (recoveryStep === 1) {
          const res = await sendResetOTP(email.toLowerCase().trim());
          setSuccess(res?.message || 'Verification PIN code dispatched to email.');
          setRecoveryStep(2);
        } else if (recoveryStep === 2) {
          await verifyResetOTP(email.toLowerCase().trim(), otp.trim());
          setRecoveryStep(3);
        } else if (recoveryStep === 3) {
          if (password !== confirmPassword) {
            throw new Error('Passwords do not match.');
          }
          await submitNewPassword(email.toLowerCase().trim(), password);
          setSuccess('Password updated successfully. Proceed with login.');
          
          // Drop recovery states down to access log-in panel cleanly
          setIsRecovering(false);
          setRecoveryStep(1);
          setOtp('');
          setPassword('');
          setConfirmPassword('');
        }
      } else {
        // --- STANDARD SIGN-IN / REGISTER PIPELINE ---
        if (isRegistering) {
          await register(username.trim(), email.toLowerCase().trim(), password);
          setIsRegistering(false);
          setSuccess('Operator profile provisioned! Proceed with verification login.');
        } else {
          await login(email.toLowerCase().trim(), password);
          onClose();
          navigate('/dashboard');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || err.message || 'Authentication framework link exception.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelRecovery = () => {
    setIsRecovering(false);
    setRecoveryStep(1);
    setError('');
    setSuccess('');
    setOtp('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-[#111622] border border-gray-800 rounded-2xl p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        
        {/* Soft Close Cross */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 font-mono text-xs p-1"
          disabled={isLoading}
        >
          [ESC]
        </button>

        {/* Brand Core Shield */}
        <div className="flex justify-center mb-5">
          <div className="w-11 h-11 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
            <Shield size={22} />
          </div>
        </div>

        <h3 className="text-lg font-bold text-center text-gray-100 tracking-tight">
          {isRecovering 
            ? `Recover Console Access (Step ${recoveryStep}/3)`
            : isRegistering ? 'Provision Admin Profile' : 'Secure Operator Console'
          }
        </h3>
        <p className="text-xs text-gray-500 text-center mt-1 mb-6">
          {isRecovering
            ? recoveryStep === 1 ? 'Request a 6-digit verification code PIN' : recoveryStep === 2 ? 'Verify the 6-digit secure token from your inbox' : 'Establish your new dashboard password'
            : isRegistering ? 'Initialize new credentials inside database layer' : 'Provide authorized security access tokens'
          }
        </p>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg font-medium mb-4 text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg font-medium mb-4 flex items-start gap-2">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* USERNAME FIELD: ONLY REGISTRATION */}
          {!isRecovering && isRegistering && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-150">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Operator Name / Username</label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-3.5 text-gray-500" />
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., Victor"
                  className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                />
              </div>
            </div>
          )}

          {/* EMAIL IDENTIFIER FIELD: LOGIN, REGISTER, & RECOVERY STEP 1 */}
          {(!isRecovering || recoveryStep === 1) && (
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Operator Identifier (Email)</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-3.5 text-gray-500" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@surveillance.local"
                  className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          {/* OTP TOKEN CRYPTO INTERACTION: RECOVERY STEP 2 */}
          {isRecovering && recoveryStep === 2 && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-150">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5 text-center">6-Digit Security Token PIN</label>
              <div className="relative">
                <KeyRound size={15} className="absolute left-3 top-4 text-gray-500" />
                <input 
                  type="text" 
                  required
                  maxLength="6"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-center font-mono text-lg tracking-[0.5em] text-sky-400 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          {/* PASSWORD SETTING LOOP CONTAINER: RECOVERY STEP 3 */}
          {isRecovering && recoveryStep === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">New Security Passkey</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-3.5 text-gray-500" />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Confirm New Passkey</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-3.5 text-gray-500" />
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STANDARD ACCESSIBILITY PASSWORD FIELD AND INLINE ACTION LINK TRIGGER */}
          {!isRecovering && (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">Security Passkey</label>
                {!isRegistering && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsRecovering(true);
                      setRecoveryStep(1);
                      setError('');
                      setSuccess('');
                    }}
                    className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors bg-transparent border-none cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-3.5 text-gray-500" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          )}

          {!isRecovering && isRegistering && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-150">
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Confirm Security Passkey</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-3.5 text-gray-500" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full bg-[#0B0F19] border border-gray-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
                  disabled={isLoading}
                >
                  {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          )}

          {/* SUBMIT TRIGGER BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/10"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                {isRecovering 
                  ? recoveryStep === 1 ? 'Dispatch Reset Code' : recoveryStep === 2 ? 'Verify Security Token' : 'Commit Passkey Change'
                  : isRegistering ? 'Register Cluster Administrator' : 'Establish Command Session'
                }
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {/* BOTTOM ACCORDION SELECTION ROUTING FOOTER */}
        <div className="mt-6 pt-5 border-t border-gray-800/60 text-center">
          {isRecovering ? (
            <button
              onClick={handleCancelRecovery}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
              type="button"
              disabled={isLoading}
            >
              Cancel recovery and return to login
            </button>
          ) : (
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
                setSuccess('');
                setPassword('');
                setConfirmPassword('');
                setShowPassword(false);
                setShowConfirmPassword(false);
              }}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
              type="button"
              disabled={isLoading}
            >
              {isRegistering ? 'Already registered? Return to Authentication' : 'No operational account? Create admin profile'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}