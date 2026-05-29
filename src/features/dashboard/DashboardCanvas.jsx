

// import React, { useState, useEffect, useRef } from 'react';
// import RGL from 'react-grid-layout';
// import { 
//   LayoutDashboard, 
//   Sliders, 
//   Maximize2, 
//   ShieldCheck, 
//   Cpu, 
//   GripVertical, 
//   Lock, 
//   Terminal, 
//   Radio, 
//   AlertTriangle, 
//   Activity, 
//   Server, 
//   Clock, 
//   HardDrive,
//   Users // Added icon for user management section navigation
// } from 'lucide-react';
// import { useAuth } from '../../context/AuthContext';
// import StreamCanvasPlayer from './StreamCanvasPlayer';
// import StationManagerSection from '../../components/sections/StationManagerSection';

// // Safely extract the core Responsive constructor from the module namespace
// const ResponsiveLayoutEngine = RGL.Responsive || RGL;

// export default function DashboardCanvas() {
//   const auth = useAuth();
  
//   // Track active sub-view section layout: 'matrices' | 'users'
//   const [activeSection, setActiveSection] = useState('matrices');
  
//   const [isCustomizeMode, setIsCustomizeMode] = useState(false);
  
//   // State to track if any video stream is currently occupying full screen
//   const [hasMaximizedStream, setHasMaximizedStream] = useState(false);
  
//   // Dynamic layout dimension tracking to completely replace the broken WidthProvider wrapper
//   const containerRef = useRef(null);
//   const [containerWidth, setContainerWidth] = useState(1200);

//   // Monitor window and sidebar resizing actions to recalculate grid boundary coordinates
//   useEffect(() => {
//     if (!containerRef.current) return;
    
//     const handleResize = () => {
//       if (containerRef.current) {
//         setContainerWidth(containerRef.current.getBoundingClientRect().width);
//       }
//     };

//     // Initialize width on mount
//     handleResize();

//     // Use a ResizeObserver to catch fluid panel updates
//     const observer = new ResizeObserver(() => handleResize());
//     observer.observe(containerRef.current);

//     window.addEventListener('resize', handleResize);
//     return () => {
//       window.removeEventListener('resize', handleResize);
//       observer.disconnect();
//     };
//   }, [activeSection]); // Recalculate on panel navigation swap actions

//   // Default coordinate blueprints configured for 12-column system engine layout grid
//   const defaultLayout = [
//     { i: 'matrix', x: 0, y: 0, w: 8, h: 4, minW: 4, minH: 3 },
//     { i: 'telemetry', x: 8, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
//     { i: 'licensing', x: 0, y: 4, w: 12, h: 2.5, minW: 6, minH: 2 }
//   ];

//   const user = auth?.user || null;
//   const currentLayout = user?.preferences?.dashboardLayout || defaultLayout;
//   const logout = auth?.logout || (() => console.log("Logout triggered"));
//   const updateUserPreferences = auth?.updateUserPreferences || (async () => true);

//   const handleLayoutChange = async (newLayout) => {
//     if (!isCustomizeMode) return;
//     await updateUserPreferences(newLayout);
//   };

//   // MOCK DATA STRUCTURES - Mirroring C++ Distributed Edge Engine Telemetry Payload Loops
//   const [mockStations] = useState([
//     {
//       id: 'stn-lagos-01',
//       name: 'Lagos Hub Alpha',
//       status: 'online',
//       metrics: { cpu: 42, ram: 58, temp: 62, ping: 24, uptime: '14d 06h 12m' }
//     },
//     {
//       id: 'stn-whse-02',
//       name: 'Warehouse Rig Beta',
//       status: 'online',
//       metrics: { cpu: 19, ram: 34, temp: 48, ping: 12, uptime: '08d 22h 41m' }
//     }
//   ]);

//   const [mockAwaitingClients] = useState([
//     { tokenId: 'tok_edge_09a3f', assignedStation: 'Port Harcourt Fuel Terminal Yard' },
//     { tokenId: 'tok_edge_77x2b', assignedStation: 'Abuja Corporate Gate Entry' }
//   ]);

//   const [mockLicense] = useState({
//     tier: 'Enterprise Multi-Station Core',
//     activeChannels: 3,
//     maxChannels: 12,
//     licenseKey: 'X59B-LL21-99A8-CC43-EE11-PRO',
//     daysRemaining: 48,
//     status: 'Valid'
//   });

//   return (
//     <div className="flex h-screen bg-[#0B0F19] overflow-hidden select-none">
      
//       {/* SIDEBAR NAVIGATION WORKSPACE */}
//       <aside className="w-64 border-r border-gray-800 bg-[#111622] flex flex-col justify-between z-10">
//         <div className="p-6">
//           <div className="flex items-center gap-2 font-bold mb-8 text-blue-400 text-lg">
//             <LayoutDashboard size={22} />
//             <span>Console Matrix</span>
//           </div>
//           <nav className="space-y-2">
//             {/* Nav Option 1: Main Matrix Canvas Workspace */}
//             <button 
//               onClick={() => setActiveSection('matrices')}
//               className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all ${
//                 activeSection === 'matrices'
//                   ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
//                   : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200 border border-transparent'
//               }`}
//             >
//               <Maximize2 size={16} /> Live Matrices
//             </button>
            
//             {/* Nav Option 2: NEW User Operational Profile Settings Accessor Link */}
//             <button 
//               onClick={() => setActiveSection('users')}
//               className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all ${
//                 activeSection === 'users'
//                   ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
//                   : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200 border border-transparent'
//               }`}
//             >
//               <Users size={16} /> Operator Settings
//             </button>

//             <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-gray-200 transition-all text-sm text-left opacity-60">
//               <Cpu size={16} /> Edge Nodes Telemetry
//             </button>
//           </nav>
//         </div>

//         <div className="p-4 border-t border-gray-800 bg-[#0E121B] flex flex-col gap-3">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs">
//               {user?.email ? user.email.substring(0, 2).toUpperCase() : 'OP'}
//             </div>
//             <div className="overflow-hidden">
//               <p className="text-xs font-semibold text-gray-200 truncate">{user?.email || 'Operator Mode'}</p>
//               <p className="text-[10px] text-emerald-400 flex items-center gap-1">
//                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> System Verified
//               </p>
//             </div>
//           </div>
//           <button 
//             onClick={logout}
//             className="w-full py-1.5 text-center rounded bg-gray-800 hover:bg-red-950/40 hover:text-red-400 text-xs text-gray-400 font-semibold border border-gray-700 hover:border-red-900/40 transition-all"
//           >
//             Disconnect Session
//           </button>
//         </div>
//       </aside>

//       {/* CORE CANVAS WORKSPACE FLOOR */}
//       <main className="flex-1 flex flex-col overflow-hidden">
        
//         {/* CONDITIONAL SUB-VIEW RENDERING ENGINE DECK */}
//         {activeSection === 'matrices' ? (
//           <>
//             {/* PANEL VIEW A: DEFAULT DRAGGABLE WORKSPACE VIEW */}
//             <header className="h-16 border-b border-gray-800 px-8 flex items-center justify-between bg-[#111622]/40 backdrop-blur z-10">
//               <div>
//                 <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-400">Customizable Workspace Canvas</h2>
//                 <p className="text-[10px] text-gray-500">All stream pools, telemetry matrices, and authorization components are entirely moveable widgets</p>
//               </div>
              
//               <button 
//                 onClick={() => setIsCustomizeMode(!isCustomizeMode)}
//                 disabled={hasMaximizedStream}
//                 className={`px-4 py-1.5 rounded text-xs font-semibold border flex items-center gap-1.5 transition-all shadow-md ${
//                   hasMaximizedStream ? 'opacity-30 cursor-not-allowed' : ''
//                 } ${
//                   isCustomizeMode 
//                     ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 animate-pulse' 
//                     : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
//                 }`}
//               >
//                 {isCustomizeMode ? <Sliders size={14} /> : <Lock size={14} />} 
//                 {isCustomizeMode ? 'Lock Grid Arrangement' : 'Unlock Layout to Drag'}
//               </button>
//             </header>

//             {/* The Grid Area with hooked width wrapper ref */}
//             <div 
//               ref={containerRef} 
//               className={`p-6 flex-1 bg-[#080B12] custom-grid-background ${
//                 hasMaximizedStream ? 'overflow-visible' : 'overflow-y-auto'
//               }`}
//             >
//               <ResponsiveLayoutEngine 
//                 className="layout"
//                 layouts={{ lg: currentLayout }}
//                 breakpoints={{ lg: 1200, md: 996, sm: 768 }}
//                 cols={{ lg: 12, md: 10, sm: 6 }}
//                 rowHeight={100}
//                 width={containerWidth}
//                 isDraggable={isCustomizeMode && !hasMaximizedStream}
//                 isResizable={isCustomizeMode && !hasMaximizedStream}
//                 draggableHandle=".widget-drag-handle"
//                 onLayoutChange={handleLayoutChange}
//                 margin={[20, 20]}
//               >
                
//                 {/* WIDGET 1: LIVE VIDEO MULTI-STREAM MATRIX LAYER */}
//                 <div key="matrix" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20 group">
//                   <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
//                     <div className="flex items-center gap-2">
//                       <div className={`flex items-center justify-center p-1 rounded transition-colors ${isCustomizeMode ? 'bg-amber-500/10 border border-amber-500/30' : ''}`}>
//                         <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
//                       </div>
//                       <h3 className="text-sm font-medium text-gray-300">Live Multi-Stream Matrix Grid</h3>
//                     </div>
//                     <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-sm font-mono tracking-wider font-bold">LIVE STREAM POOL</span>
//                   </div>
                  
//                   {/* REPLACED MATRIX ENGINES: High throughput hardware accelerated arrays */}
//                   <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 overflow-hidden">
//                     <StreamCanvasPlayer 
//                       streamUrl="ws://localhost:8080/stream/cam-main-entrance" 
//                       cameraName="HQ Main Access Terminal (Node-01)" 
//                       onMaximizeChange={setHasMaximizedStream}
//                     />
//                     <StreamCanvasPlayer 
//                       streamUrl="ws://localhost:8080/stream/cam-loading-dock" 
//                       cameraName="South Gate Loading Zone (Node-02)" 
//                       onMaximizeChange={setHasMaximizedStream}
//                     />
//                   </div>
//                 </div>
                
//                 {/* WIDGET 2: EDGE CLIENT DIAGNOSTICS & ASYNCHRONOUS HANDSHAKE LOOP */}
//                 <div key="telemetry" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20">
//                   <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
//                     <div className="flex items-center gap-2">
//                       <div className={`flex items-center justify-center p-1 rounded transition-colors ${isCustomizeMode ? 'bg-amber-500/10 border border-amber-500/30' : ''}`}>
//                         <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
//                       </div>
//                       <h3 className="text-sm font-medium text-gray-300">Edge Client System Telemetry</h3>
//                     </div>
//                     <Cpu size={14} className="text-blue-400 animate-pulse" />
//                   </div>

//                   <div className="flex-1 overflow-y-auto mt-4 space-y-3 pr-1 scrollbar-thin">
//                     {mockStations.map((station) => (
//                       <div key={station.id} className="p-3 bg-[#0B0F19]/70 border border-gray-800/80 rounded-lg text-xs">
//                         <div className="flex items-center justify-between font-medium text-gray-300 mb-2 border-b border-gray-800/40 pb-1.5">
//                           <div className="flex items-center gap-1.5">
//                             <Server size={12} className="text-blue-400" />
//                             <span>{station.name}</span>
//                           </div>
//                           <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-500/5 px-1.5 py-0.5 rounded border border-emerald-500/10">
//                             <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping"></span> ONLINE
//                           </span>
//                         </div>
                        
//                         <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-gray-400 font-mono text-[11px]">
//                           <div className="flex justify-between">
//                             <span className="text-gray-600">CPU LOAD:</span>
//                             <span className="text-gray-300 font-bold">{station.metrics.cpu}%</span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600">LATENCY:</span>
//                             <span className="text-blue-400 font-bold">{station.metrics.ping}ms</span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600">RAM USG:</span>
//                             <span className="text-gray-300">{station.metrics.ram}%</span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600">CORE TEMP:</span>
//                             <span className={station.metrics.temp > 60 ? 'text-amber-400 font-semibold' : 'text-emerald-400'}>
//                               {station.metrics.temp}°C
//                             </span>
//                           </div>
//                         </div>
//                         <div className="mt-2 text-[10px] text-gray-500 flex items-center gap-1 font-mono">
//                           <Clock size={10} /> Node Uptime: {station.metrics.uptime}
//                         </div>
//                       </div>
//                     ))}

//                     {mockAwaitingClients.map((client) => (
//                       <div key={client.tokenId} className="p-3 bg-[#1C181B]/40 border border-amber-500/10 rounded-lg border-dashed">
//                         <div className="flex items-center justify-between text-amber-400/90 font-medium mb-1.5 text-[11px]">
//                           <div className="flex items-center gap-1.5">
//                             <Radio size={12} className="text-amber-500 animate-pulse" />
//                             <span className="font-mono tracking-tight text-amber-500">{client.tokenId}</span>
//                           </div>
//                         </div>
//                         <p className="text-[10px] text-gray-400 font-sans tracking-wide leading-normal">
//                           Station: <span className="text-gray-300 font-medium">{client.assignedStation}</span>
//                         </p>
//                         <div className="mt-2 py-1 px-2 rounded bg-amber-500/5 text-amber-400/70 text-[10px] font-mono text-center border border-amber-500/10 shadow-inner flex items-center justify-center gap-1.5">
//                           <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
//                           Awaiting Asynchronous Handshake Protocol Loop...
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* WIDGET 3: ACCOUNT OPERATIONAL TRACKING & LICENSING MONITOR */}
//                 <div key="licensing" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20">
//                   <div className="flex items-center justify-between border-b border-gray-800/60 pb-2.5">
//                     <div className="flex items-center gap-2">
//                       <div className={`flex items-center justify-center p-1 rounded transition-colors ${isCustomizeMode ? 'bg-amber-500/10 border border-amber-500/30' : ''}`}>
//                         <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
//                       </div>
//                       <h3 className="text-sm font-medium text-gray-300">Account Operational Tracking & Licensing</h3>
//                     </div>
//                     <ShieldCheck size={14} className="text-emerald-400" />
//                   </div>
                  
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 flex-1">
//                     <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center">
//                       <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1">Active Architecture Plan</span>
//                       <span className="text-sm font-bold text-gray-200 block tracking-wide">{mockLicense.tier}</span>
//                       <span className="text-[10px] font-mono text-gray-400 mt-1.5 bg-gray-800/40 px-2 py-0.5 rounded border border-gray-800 w-max">
//                         Key: {mockLicense.licenseKey}
//                       </span>
//                     </div>

//                     <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center">
//                       <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mb-1.5">
//                         <span>LIVE CHANNEL QUOTA POOL</span>
//                         <span className="text-blue-400 font-bold">{mockLicense.activeChannels} / {mockLicense.maxChannels}</span>
//                       </div>
//                       <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden border border-gray-800/40">
//                         <div 
//                           className="bg-blue-500 h-full rounded-full transition-all duration-500" 
//                           style={{ width: `${(mockLicense.activeChannels / mockLicense.maxChannels) * 100}%` }}
//                         />
//                       </div>
//                       <span className="text-[9px] text-gray-500 mt-1.5 block">
//                         {mockLicense.maxChannels - mockLicense.activeChannels} modular device links remaining under verified clearance.
//                       </span>
//                     </div>

//                     <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center relative overflow-hidden">
//                       <div className="flex items-center justify-between">
//                         <div>
//                           <span className="text-[10px] text-gray-500 font-mono uppercase block mb-0.5">Subscription Lifespan</span>
//                           <span className="text-xl font-extrabold text-emerald-400 font-mono tracking-tighter">
//                             {mockLicense.daysRemaining} <span className="text-xs font-normal text-gray-400">Days Remaining</span>
//                           </span>
//                         </div>
//                         {mockLicense.daysRemaining <= 60 && (
//                           <div className="p-2 bg-amber-500/5 rounded border border-amber-500/20 text-amber-400 animate-pulse">
//                             <AlertTriangle size={16} />
//                           </div>
//                         )}
//                       </div>
                      
//                       <div className="mt-2 text-[10px] text-amber-400/80 bg-amber-500/5 rounded border border-amber-500/10 px-2 py-1 text-center font-medium">
//                         Plan renewal notification triggered on system schedule.
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//               </ResponsiveLayoutEngine>
//             </div>
//           </>
//         ) : (
//           /* PANEL VIEW B: RENDER THE USERS SETTINGS INTERFACE INSTEAD */
//           <div ref={containerRef} className="flex-1 overflow-y-auto bg-[#080B12] p-6">
//             <StationManagerSection />
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }









import React, { useState, useEffect, useRef } from 'react';
import RGL from 'react-grid-layout';
import { 
  LayoutDashboard, 
  Sliders, 
  Maximize2, 
  ShieldCheck, 
  Cpu, 
  GripVertical, 
  Lock, 
  Radio, 
  AlertTriangle, 
  Server, 
  Clock, 
  Users, 
  Loader2,
  Video,
  ChevronDown,
  Search,
  Menu, 
  X,
  Activity,
  Globe,
  Layout, // ADDED FOR HEADER ICON
  Bell
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotificationSystem } from '../../components/NotificationLayer';
import StreamCanvasPlayer from './StreamCanvasPlayer';
import StationManagerSection from '../../components/sections/StationManagerSection';

const ResponsiveLayoutEngine = RGL.Responsive || RGL;

export default function DashboardCanvas() {
  const auth = useAuth();
  const { toasts, history, acknowledgeCritical, clearHistory } = useNotificationSystem();
  const token = sessionStorage.getItem('surveillance_jwt');
  
  const [activeSection, setActiveSection] = useState('matrices');
  const [isCustomizeMode, setIsCustomizeMode] = useState(false);
  const [hasMaximizedStream, setHasMaximizedStream] = useState(false);
  
  // SIDEBAR TOGGLE STATE (Defaults to open/out)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // NOTIFICATION DRAWER STATE
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  
  const containerRef = useRef(null);
  const dropdownRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(1200);

  // HARDWARE ECOSYSTEM STATES
  const [liveNodes, setLiveNodes] = useState([]);
  const [isLoadingNodes, setIsLoadingNodes] = useState(true);
  const [activeStationId, setActiveStationId] = useState(null);
  
  // SEARCHABLE DROPDOWN STATES
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // DEDICATED TELEMETRY VIEW FILTER STATE
  const [telemetrySearch, setTelemetrySearch] = useState('');

  // Fetch active ecosystem nodes
  const URL_BACKEND_SERVER = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
  const WS_BACKEND_URL_SERVER = import.meta.env.VITE_SOCKET_SERVER || 'ws://localhost:8080';
  
  useEffect(() => {
    const fetchActiveFleet = async () => {
      try {
        if (activeSection !== 'matrices' && activeSection !== 'telemetry-view') return;
        
        const response = await fetch(`${URL_BACKEND_SERVER}/fleet/nodes`, {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const data = await response.json();
        
        let nodesList = [];
        if (data.success && data.nodes) {
          nodesList = data.nodes;
        } else if (Array.isArray(data)) {
          nodesList = data;
        }

        setLiveNodes(nodesList);

        if (nodesList.length > 0 && !activeStationId) {
          setActiveStationId(nodesList[0]._id);
        }
      } catch (err) {
        console.error("Failed syncing dynamic edge node matrix structures:", err);
      } finally {
        setIsLoadingNodes(false);
      }
    };

    fetchActiveFleet();
    const telemetryInterval = setInterval(fetchActiveFleet, 5000);
    return () => clearInterval(telemetryInterval);
  }, [token, activeSection, activeStationId]);

  // Handle click outside to close dropdown safely
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Monitor layout dimension adjustments
  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };
    handleResize();
    const observer = new ResizeObserver(() => handleResize());
    observer.observe(containerRef.current);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [activeSection, isSidebarOpen]);

  const defaultLayout = [
    { i: 'matrix', x: 0, y: 0, w: 8, h: 4.5, minW: 6, minH: 4 },
    { i: 'telemetry', x: 8, y: 0, w: 4, h: 4.5, minW: 3, minH: 3 },
    { i: 'licensing', x: 0, y: 4.5, w: 12, h: 2.2, minW: 6, minH: 2 }
  ];

  const user = auth?.user || null;
  const currentLayout = user?.preferences?.dashboardLayout || defaultLayout;
  const logout = auth?.logout || (() => {});
  const updateUserPreferences = auth?.updateUserPreferences || (async () => true);

  const handleLayoutChange = async (newLayout) => {
    if (!isCustomizeMode) return;
    await updateUserPreferences(newLayout);
  };

  // Filter stations based on layout dropdown search term
  const filteredNodes = liveNodes.filter(node => 
    node.setupName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter stations for the main Telemetry panel (matches name or region)
  const bulkFilteredTelemetryNodes = liveNodes.filter(node => 
    node.setupName?.toLowerCase().includes(telemetrySearch.toLowerCase()) ||
    node.region?.toLowerCase().includes(telemetrySearch.toLowerCase())
  );

  const selectedNode = liveNodes.find(node => node._id === activeStationId) || liveNodes[0];
  const activeStationCameras = selectedNode?.cameras || [];
  const activeChannelsCount = liveNodes.reduce((acc, curr) => acc + (curr.cameras?.length || 0), 0);

  // Calculate unread notification count
  const unreadCount = toasts.length;

  const [mockLicense] = useState({
    tier: 'Enterprise Multi-Station Core',
    maxChannels: 12,
    licenseKey: 'X59B-LL21-99A8-CC43-EE11-PRO',
    daysRemaining: 48,
    status: 'Valid'
  });

  return (
    <div className="flex h-screen bg-[#0B0F19] overflow-hidden select-none relative">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className={`
        fixed inset-y-0 left-0 md:relative z-40
        ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full md:w-0 md:translate-x-0'} 
        border-r border-gray-800 bg-[#111622] flex flex-col justify-between 
        transition-all duration-300 ease-in-out overflow-hidden
      `}>
        <div className="p-6 w-64"> 
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 font-bold text-blue-400 text-lg">
              <LayoutDashboard size={22} />
              <span>Console Matrix</span>
            </div>
            {/* Mobile Only Close Trigger Button */}
            <button 
              onClick={() => setIsSidebarOpen(false)} 
              className="md:hidden text-gray-400 hover:text-white p-1"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => setActiveSection('matrices')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all ${
                activeSection === 'matrices'
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
              }`}
            >
              <Maximize2 size={16} /> Live Matrices
            </button>
            
            <button 
              onClick={() => setActiveSection('users')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all ${
                activeSection === 'users'
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
              }`}
            >
              <Users size={16} /> Operator Settings
            </button>

            {/* SYSTEM TELEMETRY SIDEBAR LINK */}
            <button
              onClick={() => setActiveSection('telemetry-view')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm text-left transition-all ${
                activeSection === 'telemetry-view'
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
              }`}
            >
              <Cpu size={16} className={activeSection === 'telemetry-view' ? 'text-blue-400' : 'text-gray-400'} /> Fleet Telemetry
            </button>
          </nav>
        </div>
       
        {/* OPERATOR ACCOUNT PROFILE CONTAINER CARD */}
        <div className="p-4 border-t border-gray-800 bg-[#0E121B] flex flex-col gap-3 w-64">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs uppercase">
              {user?.username ? user.username.substring(0, 2) : user?.email ? user.email.substring(0, 2) : 'OP'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gray-500 mb-1">Signed in as</p>
              <p className="text-sm font-semibold text-gray-200 truncate max-w-[140px]">
                {user?.username || user?.email || 'Operator Mode'}
              </p>
              {user?.username && user?.email && (
                <p className="text-[10px] text-gray-400 truncate max-w-[140px]">{user.email}</p>
              )}
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> System Verified
              </p>
            </div>
          </div>
          <button onClick={logout} className="w-full py-1.5 text-center rounded bg-gray-800 hover:bg-red-950/40 hover:text-red-400 text-xs text-gray-400 font-semibold border border-gray-700 transition-all">
            Disconnect Session
          </button>
        </div>
      </aside>

      {/* MOBILE BACKDROP OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* CORE WORKSPACE FLOOR */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        {activeSection === 'matrices' ? (
          <>
           
           <header className="h-16 border-b border-gray-800 px-6 md:px-8 flex items-center justify-between bg-[#111622]/40 backdrop-blur z-10 gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <button
                  onClick={() => typeof setIsSidebarOpen === 'function' && setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 rounded-lg bg-[#161B26] border border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700 transition-all shrink-0"
                  title={typeof isSidebarOpen !== 'undefined' && isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                >
                  <Menu size={18} />
                </button>
                
                <div className="flex items-center gap-2.5 min-w-0">
                  {Layout && <Layout size={18} className="text-blue-500 shrink-0 hidden sm:block" />}
                  <div className="truncate">
                    <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-400 truncate">Customizable Workspace Canvas</h2>
                    <p className="text-[10px] text-gray-500 truncate hidden sm:block">All modules are entirely responsive and fluid layout elements</p>
                  </div>
                </div>
              </div>

              {/* RIGHT ALIGNED HEADER ACTIONS */}
              <div className="flex items-center gap-4">
                
                {/* NOTIFICATION INDICATOR */}
                <button
                  onClick={() => setIsNotificationDrawerOpen(!isNotificationDrawerOpen)}
                  className="relative p-2 rounded-lg bg-[#161B26] border border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700 transition-all shrink-0 z-50"
                >
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-4.5 bg-red-600 text-white text-[9px] font-mono font-bold rounded-full px-1 flex items-center justify-center border border-[#0B0F19]">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* CUSTOMIZATION LOCK TOGGLE */}
                <button 
                  onClick={() => setIsCustomizeMode(!isCustomizeMode)}
                  disabled={hasMaximizedStream}
                  className={`px-4 py-1.5 rounded text-xs font-semibold border flex items-center gap-1.5 transition-all shrink-0 ${
                    isCustomizeMode ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 animate-pulse' : 'bg-gray-800 border-gray-700 text-gray-300'
                  }`}
                >
                  {isCustomizeMode ? <Sliders size={14} /> : <Lock size={14} />} 
                  <span className="hidden sm:inline">{isCustomizeMode ? 'Lock Grid Arrangement' : 'Unlock Layout to Drag'}</span>
                  <span className="sm:hidden">{isCustomizeMode ? 'Lock' : 'Unlock'}</span>
                </button>

              </div>
            </header>

            <div ref={containerRef} className="py-6 flex-1 bg-[#080B12] custom-grid-background overflow-y-auto">
              <ResponsiveLayoutEngine 
                className="layout"
                layouts={{ lg: currentLayout }}
                breakpoints={{ lg: 1200, md: 996, sm: 768 }}
                cols={{ lg: 12, md: 10, sm: 6 }}
                rowHeight={100}
                width={containerWidth}
                isDraggable={isCustomizeMode && !hasMaximizedStream}
                isResizable={isCustomizeMode && !hasMaximizedStream}
                draggableHandle=".widget-drag-handle"
                onLayoutChange={handleLayoutChange}
                margin={[20, 20]}
              >
                
                {/* WIDGET 1: LIVE MATRICES DROPDOWN CONTAINER */}
                <div key="matrix" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-visible shadow-xl shadow-black/20 group">
                  <div className="flex items-center justify-between border-b border-gray-800/60 pb-3 z-30">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center p-1 rounded ${isCustomizeMode ? 'bg-amber-500/10' : ''}`}>
                        <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
                      </div>

                      <div className="relative" ref={dropdownRef}>
                        <button
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          disabled={isLoadingNodes || liveNodes.length === 0}
                          className="bg-[#0A0D14] border border-gray-800 rounded-lg px-4 py-1.5 text-xs font-mono font-bold text-gray-200 hover:border-gray-700 flex items-center gap-4 transition-all min-w-[220px] justify-between shadow-inner"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <span className={`w-1.5 h-1.5 rounded-full ${selectedNode?.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`} />
                            {selectedNode ? selectedNode.setupName : 'SELECT STATION NODE'}
                          </span>
                          <ChevronDown size={14} className={`text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                          <div className="absolute left-0 mt-1.5 w-[280px] bg-[#0E131F] border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-50 flex flex-col max-h-[320px] animate-in fade-in slide-in-from-top-1 duration-150">
                            <div className="p-2 border-b border-gray-800 bg-[#0A0D14] flex items-center gap-2">
                              <Search size={12} className="text-gray-500 shrink-0" />
                              <input 
                                type="text"
                                placeholder="Search stations..."
                                value={searchTerm}
                                onClick={(e) => e.stopPropagation()} 
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-transparent border-none text-xs font-mono text-gray-200 outline-none placeholder-gray-600 py-0.5"
                              />
                            </div>

                            <div className="overflow-y-auto flex-1 py-1 divide-y divide-gray-900/40 scrollbar-thin">
                              {filteredNodes.length === 0 ? (
                                <div className="text-[11px] font-mono text-gray-600 py-6 text-center">No stations match criteria</div>
                              ) : (
                                filteredNodes.map((node) => {
                                  const isSelected = node._id === activeStationId;
                                  return (
                                    <button
                                      key={node._id}
                                      onClick={() => {
                                        setActiveStationId(node._id);
                                        setIsDropdownOpen(false);
                                        setSearchTerm('');
                                      }}
                                      className={`w-full px-3 py-2 text-left font-mono text-xs flex items-center justify-between transition-colors ${
                                        isSelected ? 'bg-blue-600/10 text-blue-400 font-bold' : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
                                      }`}
                                    >
                                      <span className="flex items-center gap-2 truncate pr-2">
                                        <span className={`w-1 h-1 rounded-full ${node.status === 'online' ? 'bg-emerald-400' : 'bg-gray-600'}`} />
                                        <span className="truncate">{node.setupName}</span>
                                      </span>
                                      <span className="text-[10px] text-gray-600 scale-90 select-none bg-gray-950 px-1 py-0.5 rounded shrink-0 font-normal">
                                        {node.cameras?.length || 0} CH
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-sm font-mono tracking-wider font-bold">
                      MATRIX CHANNELS
                    </span>
                  </div>

                  <div className="flex-1 mt-4 overflow-y-auto pr-1 scrollbar-thin z-10">
                    {liveNodes.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500 py-12 font-mono text-xs">
                        <Radio size={20} className="mb-2 text-gray-600 animate-pulse" />
                        No active targets provisioned on network.
                      </div>
                    ) : activeStationCameras.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center py-12 text-xs font-mono text-gray-500 bg-[#0A0D14]/50 rounded-lg border border-dashed border-gray-800/40">
                        <Video size={18} className="text-gray-600 mb-1.5" />
                        No live tracking streams verified on this station hardware channel link.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeStationCameras.map((camera) => (
                          <StreamCanvasPlayer 
                            key={camera.cameraId}
                            streamUrl={`${WS_BACKEND_URL_SERVER}/stream/${camera.cameraId}`} 
                            cameraName={camera.cameraName} 
                            onMaximizeChange={setHasMaximizedStream}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* WIDGET 2: EDGE CLIENT DIAGNOSTICS & SYSTEM TELEMETRY */}
                <div key="telemetry" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20">
                  <div className="flex items-center justify-between border-b border-gray-800/60 pb-3">
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center justify-center p-1 rounded transition-colors ${isCustomizeMode ? 'bg-amber-500/10 border border-amber-500/30' : ''}`}>
                        <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
                      </div>
                      <h3 className="text-sm font-medium text-gray-300">Edge Client System Telemetry</h3>
                    </div>
                    <Cpu size={14} className="text-blue-400 animate-pulse" />
                  </div>

                  <div className="flex-1 overflow-y-auto mt-4 space-y-3 pr-1 scrollbar-thin">
                    {isLoadingNodes ? (
                      <div className="flex flex-col items-center justify-center h-32 gap-2 text-gray-500 text-xs font-mono">
                        <Loader2 size={16} className="animate-spin text-blue-500" />
                        Syncing active fleet elements...
                      </div>
                    ) : liveNodes.length === 0 ? (
                      <div className="text-center py-8 text-xs font-mono text-gray-600">No hardware systems initialized.</div>
                    ) : (
                      liveNodes.map((node) => {
                        const isOnline = node.status === 'online';
                        return (
                          <div 
                            key={node._id} 
                            onClick={() => setActiveStationId(node._id)}
                            className={`p-3 border rounded-lg text-xs cursor-pointer transition-all ${
                              node._id === activeStationId 
                                ? 'bg-[#151D30] border-blue-500/50 shadow-md ring-1 ring-blue-500/20' 
                                : isOnline ? 'bg-[#0B0F19]/70 border-gray-800/80 hover:border-gray-700' : 'bg-[#140D11]/30 border-red-950/40 opacity-70'
                            }`}
                          >
                            <div className="flex items-center justify-between font-medium text-gray-300 mb-2 border-b border-gray-800/40 pb-1.5">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Server size={12} className={isOnline ? "text-blue-400" : "text-gray-500"} />
                                <span className="truncate">{node.setupName}</span>
                              </div>
                              <span className={`text-[10px] font-mono flex items-center gap-1 px-1.5 py-0.5 rounded border ${isOnline ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10' : 'text-gray-500 bg-gray-500/5 border-gray-500/10'}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`}></span> 
                                {node.status ? node.status.toUpperCase() : 'OFFLINE'}
                              </span>
                            </div>
                            
                            {isOnline ? (
                              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-gray-400 font-mono text-[11px]">
                                <div className="flex justify-between"><span className="text-gray-600">CPU LOAD:</span><span className="text-gray-300 font-bold">{(node.telemetry?.cpuUsage || 0).toFixed(0)}%</span></div>
                                <div className="flex justify-between"><span className="text-gray-600">LATENCY:</span><span className="text-blue-400 font-bold">{node.telemetry?.networkLatency || 0}ms</span></div>
                                <div className="flex justify-between"><span className="text-gray-600">RAM USG:</span><span className="text-gray-300">{(node.telemetry?.ramUsage || 0).toFixed(0)}%</span></div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">CORE TEMP:</span>
                                  <span className={(node.telemetry?.temperature || 0) > 60 ? 'text-amber-400 font-semibold' : 'text-emerald-400'}>{node.telemetry?.temperature || 0}°C</span>
                                </div>
                              </div>
                            ) : (
                              <div className="py-1.5 px-2 rounded bg-amber-500/5 text-amber-400/70 text-[10px] font-mono text-center border border-amber-500/10 flex items-center justify-center gap-1.5">
                                <Radio size={11} className="animate-pulse text-amber-500" /> Handshake Protocol Pending...
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* WIDGET 3: ACCOUNT LICENSING MONITOR */}
                <div key="licensing" className="bg-[#161B26] border border-gray-800 rounded-xl p-5 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20">
                  <div className="flex items-center justify-between border-b border-gray-800/60 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center justify-center p-1 rounded transition-colors ${isCustomizeMode ? 'bg-amber-500/10 border border-amber-500/30' : ''}`}>
                        <GripVertical size={14} className={`text-gray-500 ${isCustomizeMode ? 'text-amber-400 cursor-grab widget-drag-handle' : 'opacity-20'}`} />
                      </div>
                      <h3 className="text-sm font-medium text-gray-300">Account Operational Tracking & Licensing</h3>
                    </div>
                    <ShieldCheck size={14} className="text-emerald-400" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 flex-1">
                    <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center">
                      <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1">Active Architecture Plan</span>
                      <span className="text-sm font-bold text-gray-200 block tracking-wide">{mockLicense.tier}</span>
                      <span className="text-[10px] font-mono text-gray-400 mt-1.5 bg-gray-800/40 px-2 py-0.5 rounded border border-gray-800 w-max">Key: {mockLicense.licenseKey}</span>
                    </div>

                    <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center">
                      <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mb-1.5">
                        <span>LIVE CHANNEL QUOTA POOL</span>
                        <span className="text-blue-400 font-bold">{activeChannelsCount} / {mockLicense.maxChannels}</span>
                      </div>
                      <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden border border-gray-800/40">
                        <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${(activeChannelsCount / mockLicense.maxChannels) * 100}%` }} />
                      </div>
                    </div>

                    <div className="bg-[#0B0F19] p-3 rounded-lg border border-gray-800/60 flex flex-col justify-center relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-500 font-mono uppercase block mb-0.5">Subscription Lifespan</span>
                          <span className="text-xl font-extrabold text-emerald-400 font-mono tracking-tighter">
                            {mockLicense.daysRemaining} <span className="text-xs font-normal text-gray-400">Days Remaining</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </ResponsiveLayoutEngine>
            </div>
          </>
        ) : activeSection === 'telemetry-view' ? (
          <>
            <header className="h-16 border-b border-gray-800 px-6 md:px-8 flex items-center justify-between bg-[#111622]/40 backdrop-blur z-10 gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 rounded-lg bg-[#161B26] border border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700 transition-all shrink-0"
                >
                  <Menu size={18} />
                </button>
                <div className="truncate">
                  <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-200 flex items-center gap-2">
                    <Activity size={16} className="text-blue-400" /> Fleet Diagnostics Hub
                  </h2>
                  <p className="text-[10px] text-gray-500 hidden sm:block">Comprehensive operational telemetry parameters for edge environments</p>
                </div>
              </div>
              
              <div className="relative w-full max-w-xs sm:max-w-sm">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Filter by station name or region..."
                  value={telemetrySearch}
                  onChange={(e) => setTelemetrySearch(e.target.value)}
                  className="w-full bg-[#0E131F] border border-gray-800 rounded-lg pl-9 pr-4 py-1.5 text-xs font-mono text-gray-200 outline-none focus:border-blue-500/50 transition-colors placeholder-gray-600"
                />
                {telemetrySearch && (
                  <button 
                    onClick={() => setTelemetrySearch('')} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 text-xs font-mono"
                  >
                    clear
                  </button>
                )}
              </div>
            </header>

            <div ref={containerRef} className="p-6 md:p-8 flex-1 bg-[#080B12] overflow-y-auto">
              {isLoadingNodes ? (
                <div className="flex flex-col items-center justify-center h-64 gap-3 text-gray-500 text-sm font-mono">
                  <Loader2 size={24} className="animate-spin text-blue-500" />
                  Syncing structural runtime vectors...
                </div>
              ) : bulkFilteredTelemetryNodes.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center border border-dashed border-gray-800 rounded-xl bg-[#111622]/20 p-8">
                  <AlertTriangle size={28} className="text-amber-500/60 mb-2" />
                  <p className="text-xs font-mono text-gray-400">No telemetry targets found matching "{telemetrySearch}"</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {bulkFilteredTelemetryNodes.map((node) => {
                    const isOnline = node.status === 'online';
                    return (
                      <div key={node._id} className="bg-[#161B26] border border-gray-800 rounded-xl p-5 shadow-xl shadow-black/10 flex flex-col justify-between">
                        <div className="flex items-start justify-between border-b border-gray-800/60 pb-3 mb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <Server size={16} className={isOnline ? "text-blue-400" : "text-gray-600"} />
                              <h3 className="text-sm font-bold text-gray-200 tracking-wide font-mono">{node.setupName}</h3>
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-[11px] text-gray-500 font-mono">
                              <span className="flex items-center gap-1"><Globe size={12} /> Region: {node.region || 'Unassigned'}</span>
                              <span>ID: {node._id.substring(0, 8)}...</span>
                            </div>
                          </div>
                          <span className={`text-xs font-mono flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${isOnline ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/20' : 'text-gray-500 bg-gray-500/5 border-gray-500/20'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`}></span>
                            {node.status ? node.status.toUpperCase() : 'OFFLINE'}
                          </span>
                        </div>

                        {isOnline ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                            <div className="bg-[#0A0D14] p-3 rounded-lg border border-gray-800/40">
                              <span className="text-gray-500 text-[10px] block mb-1">CPU UTILIZATION</span>
                              <span className="text-base font-bold text-gray-200">{(node.telemetry?.cpuUsage || 0).toFixed(1)}%</span>
                            </div>
                            <div className="bg-[#0A0D14] p-3 rounded-lg border border-gray-800/40">
                              <span className="text-gray-500 text-[10px] block mb-1">MEMORY POOL</span>
                              <span className="text-base font-bold text-gray-200">{(node.telemetry?.ramUsage || 0).toFixed(1)}%</span>
                            </div>
                            <div className="bg-[#0A0D14] p-3 rounded-lg border border-gray-800/40">
                              <span className="text-gray-500 text-[10px] block mb-1">NETWORK LATENCY</span>
                              <span className="text-base font-bold text-blue-400">{node.telemetry?.networkLatency || 0} ms</span>
                            </div>
                            <div className="bg-[#0A0D14] p-3 rounded-lg border border-gray-800/40">
                              <span className="text-gray-500 text-[10px] block mb-1">THERMAL CORE</span>
                              <span className={`text-base font-bold ${(node.telemetry?.temperature || 0) > 65 ? 'text-amber-400' : 'text-emerald-400'}`}>{node.telemetry?.temperature || 0}°C</span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 rounded-lg bg-red-950/10 border border-red-950/30 text-center font-mono text-xs text-gray-500 flex items-center justify-center gap-2">
                            <Radio size={14} className="animate-pulse text-red-500" /> Awaiting edge node socket response...
                          </div>
                        )}

                        <div className="mt-4 pt-3 border-t border-gray-800/40 flex items-center justify-between text-[11px] font-mono text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <Video size={12} className="text-gray-400" /> Active Camera Links: <strong className="text-gray-300 font-semibold">{node.cameras?.length || 0} Channels</strong>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <header className="h-16 border-b border-gray-800 px-6 md:px-8 flex items-center bg-[#111622]/40 backdrop-blur z-10 gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-lg bg-[#161B26] border border-gray-800 text-gray-400 hover:text-gray-200 hover:border-gray-700 transition-all shrink-0"
                title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
              >
                <Menu size={18} />
              </button>
              <div className="truncate">
                <h2 className="text-sm font-semibold tracking-wide uppercase text-gray-200 flex items-center gap-2">
                  <Users size={16} className="text-blue-400" /> Operator Configuration Settings
                </h2>
                <p className="text-[10px] text-gray-500 hidden sm:block">Provision new tracking deployment hardware structures and core permission schemes</p>
              </div>
            </header>

            <div ref={containerRef} className="flex-1 overflow-y-auto bg-[#080B12] p-6 md:p-8">
              <StationManagerSection />
            </div>
          </>
        )}

        {/* ================================================================= */}
        {/* GLOBAL HOISTED NOTIFICATION SLIDE-OUT HISTORY DRAWER              */}
        {/* Placed here, outside the conditional brackets, it functions on ALL views */}
        {/* ================================================================= */}

        {/* NOTIFICATION DRAWER BACKDROP OVERLAY */}
        {isNotificationDrawerOpen && (
          <div 
            className="fixed inset-0 bg-black/40 z-40 transition-opacity"
            onClick={() => setIsNotificationDrawerOpen(false)}
          />
        )}

        <aside className={`
          fixed top-0 right-0 h-full w-80 z-50
          bg-[#111622] border-l border-gray-800 shadow-2xl
          transform transition-transform duration-300 ease-in-out flex flex-col justify-between
          ${isNotificationDrawerOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-[#161B26]">
            <div className="flex items-center gap-2 text-gray-200 font-semibold text-sm">
              <Bell size={16} className="text-blue-400" />
              <span>Event Log Registry</span>
            </div>
            <button 
              onClick={() => setIsNotificationDrawerOpen(false)}
              className="text-gray-500 hover:text-gray-300 p-1"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
            {(!history || history.length === 0) ? (
              <div className="text-center text-gray-600 font-mono text-[11px] py-12">
                No telemetry alerts recorded in current session scope.
              </div>
            ) : (
              history.map((alert) => {
                const borderColors = {
                  info: 'border-blue-500/30 bg-blue-500/5',
                  warning: 'border-amber-500/30 bg-amber-500/5',
                  critical: alert.acknowledged ? 'border-gray-800 bg-gray-900/30 opacity-60' : 'border-red-500/40 bg-red-500/5 animate-pulse'
                }[alert.type] || 'border-gray-800 bg-gray-900/10';

                return (
                  <div key={alert.id} className={`p-3 border rounded-lg text-xs transition-all ${borderColors}`}>
                    <div className="flex justify-between items-start mb-1 gap-2">
                      <span className="font-semibold text-gray-300 truncate">
                        {alert.title} {alert.count > 1 && `(${alert.count})`}
                      </span>
                      {alert.type === 'critical' && !alert.acknowledged && (
                        <button
                          onClick={() => acknowledgeCritical(alert.id)}
                          className="px-1.5 py-0.5 text-[9px] font-mono bg-red-950/80 border border-red-500/30 rounded text-red-400 hover:bg-red-500 hover:text-white transition-all shrink-0"
                        >
                          ACK
                        </button>
                      )}
                    </div>
                    <p className="text-gray-400 text-[11px] font-sans leading-relaxed">{alert.message}</p>
                    <div className="mt-2 text-[9px] font-mono text-gray-600 text-right">
                      {alert.receivedAt ? new Date(alert.receivedAt).toLocaleTimeString() : 'Recent'}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {history && history.length > 0 && (
            <div className="p-3 border-t border-gray-800 bg-[#0E121B]">
              <button
                onClick={clearHistory}
                className="w-full py-1.5 rounded bg-gray-800/60 hover:bg-gray-800 text-center text-xs font-mono text-gray-400 hover:text-gray-200 transition-colors border border-gray-700/50"
              >
                Clear History Feed
              </button>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}