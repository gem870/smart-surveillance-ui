// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext'; // <-- IMPORT CONTEXT LAYER
// import LandingPage from './features/public_site/LandingPage';
// import DashboardCanvas from './features/dashboard/DashboardCanvas';

// const PricingTable = () => (
//   <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-6">
//     <div className="max-w-md w-full bg-[#161B26] border border-gray-800 rounded-xl p-8 text-center">
//       <h2 className="text-xl font-bold mb-2">Subscription & Deployment Plans</h2>
//       <p className="text-sm text-gray-400 mb-6">Provision scalable container limits and persistent storage durations.</p>
//       <div className="bg-[#0B0F19] p-4 rounded-lg border border-gray-800 mb-6">
//         <span className="text-3xl font-extrabold text-blue-400">$29</span> <span className="text-gray-500 text-xs">/ node monthly</span>
//       </div>
//       <a href="/" className="block w-full bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold py-2 rounded-lg transition-all">
//         Return to Overview
//       </a>
//     </div>
//   </div>
// );

// // Protected Guard Component: Prevents unauthenticated users from bypassing the console portal
// function ProtectedRoute({ children }) {
//   const { isAuthenticated, loading } = useAuth();
  
//   // 1. Synchronous fallback: Look for your EXACT storage key name
//   const hasLocalSession = localStorage.getItem('surveillance_jwt');

//   // 2. CRITICAL: If the authentication system is actively loading/verifying, show a loading state
//   // instead of treating an empty user state as "not logged in" and kicking you out!
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center">
//         <div className="text-blue-500 font-semibold animate-pulse text-sm">
//           Establishing Secure Console Session...
//         </div>
//       </div>
//     );
//   }

//   // 3. If loading is done, evaluate if we have a valid session
//   return (isAuthenticated || hasLocalSession) ? children : <Navigate to="/" replace />;
// }

// function App() {
//   return (
//     <AuthProvider> {/* <-- PROVIDER BOUNDARY */}
//       <Router>
//         <Routes>
//           {/* Public Vectors */}
//           <Route path="/" element={<LandingPage />} />
//           <Route path="/pricing" element={<PricingTable />} />

//           {/* Secure Private Vectors guarded by user verification */}
//           <Route 
//             path="/dashboard" 
//             element={
//               <ProtectedRoute>
//                 <DashboardCanvas />
//               </ProtectedRoute>
//             } 
//           />

//           {/* <Route path="/dashboard" element={<DashboardCanvas/>} /> */}

//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext'; 
import { NotificationProvider } from './components/NotificationLayer';
import LandingPage from './features/public_site/LandingPage';
import DashboardCanvas from './features/dashboard/DashboardCanvas';

const PricingTable = () => (
  <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-6">
    <div className="max-w-md w-full bg-[#161B26] border border-gray-800 rounded-xl p-8 text-center">
      <h2 className="text-xl font-bold mb-2">Subscription & Deployment Plans</h2>
      <p className="text-sm text-gray-400 mb-6">Provision scalable container limits and persistent storage durations.</p>
      <div className="bg-[#0B0F19] p-4 rounded-lg border border-gray-800 mb-6">
        <span className="text-3xl font-extrabold text-blue-400">$29</span> <span className="text-gray-500 text-xs">/ node monthly</span>
      </div>
      <a href="/" className="block w-full bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold py-2 rounded-lg transition-all">
        Return to Overview
      </a>
    </div>
  </div>
);

// Protected Guard Component
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const hasLocalSession = sessionStorage.getItem('surveillance_jwt');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center">
        <div className="text-blue-500 font-semibold animate-pulse text-sm">
          Establishing Secure Console Session...
        </div>
      </div>
    );
  }

  return (isAuthenticated || hasLocalSession) ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <AuthProvider>
      {/* 1. Router goes first so notification utilities can safely use navigation links */}
      <Router>
        {/* 2. NotificationProvider sits inside Router, but wraps all application routes */}
        <NotificationProvider>
          <Routes>
            {/* Public Vectors */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/pricing" element={<PricingTable />} />

            {/* Secure Private Vectors */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardCanvas />
                </ProtectedRoute>
              } 
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;