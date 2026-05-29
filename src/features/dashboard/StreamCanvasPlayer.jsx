
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  AlertCircle, 
  Loader2, 
  Maximize2, 
  Minimize2, 
  Shield, 
  Eye, 
  Moon,
  CheckCircle2
} from 'lucide-react';

export default function StreamCanvasPlayer({ streamUrl, cameraName, onMaximizeChange }) {
  const canvasRef = useRef(null);
  const maxCanvasRef = useRef(null);
  const wsRef = useRef(null);
  const frameBufferRef = useRef(new Image());
  const animationFrameIdRef = useRef(null);
  const menuRef = useRef(null);
  const maxMenuRef = useRef(null);
  
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [fps, setFps] = useState(0);
  
  // Interaction, UI & Transition States
  const [isMaximized, setIsMaximized] = useState(false);
  const [showGridMenu, setShowGridMenu] = useState(false);
  const [showMaxMenu, setShowMaxMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

  // AI Pipeline Toggles
  const [detections, setDetections] = useState({
    faceRecognition: true, //
    motionTracking: false, //
    nightEnhancement: false, //
  });

  // Dismiss context menus on click-away
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowGridMenu(false);
      }
      if (maxMenuRef.current && !maxMenuRef.current.contains(e.target)) {
        setShowMaxMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // High-performance video stream loop handling
  useEffect(() => {
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    const renderLoop = () => {
      const canvas = canvasRef.current;
      const maxCanvas = maxCanvasRef.current;
      const img = frameBufferRef.current;

      if (img.complete && img.naturalWidth > 0) {
        if (canvas) {
          if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
          }
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }

        if (maxCanvas) {
          if (maxCanvas.width !== img.naturalWidth || maxCanvas.height !== img.naturalHeight) {
            maxCanvas.width = img.naturalWidth;
            maxCanvas.height = img.naturalHeight;
          }
          const maxCtx = maxCanvas.getContext('2d');
          maxCtx.drawImage(img, 0, 0, maxCanvas.width, maxCanvas.height);
        }
        
        frameCount++;
      }

      const now = performance.now();
      if (now - lastFpsUpdate >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastFpsUpdate)));
        frameCount = 0;
        lastFpsUpdate = now;
      }

      animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    const connectStreamWS = () => {
      try {
        setConnectionStatus('connecting');
        wsRef.current = new WebSocket(streamUrl);
        wsRef.current.binaryType = 'blob';

        wsRef.current.onopen = () => {
          setConnectionStatus('online');
          animationFrameIdRef.current = requestAnimationFrame(renderLoop);
        };

        wsRef.current.onmessage = (event) => {
          if (!(event.data instanceof Blob)) return;
          const blobUrl = URL.createObjectURL(event.data);
          const prevSrc = frameBufferRef.current.src;
          frameBufferRef.current.src = blobUrl;
          if (prevSrc && prevSrc.startsWith('blob:')) {
            URL.revokeObjectURL(prevSrc);
          }
        };

        wsRef.current.onclose = () => {
          setConnectionStatus('offline');
          cancelAnimationFrame(animationFrameIdRef.current);
        };

        wsRef.current.onerror = () => setConnectionStatus('offline');
      } catch (e) {
        setConnectionStatus('offline');
      }
    };

    connectStreamWS();

    return () => {
      if (wsRef.current) wsRef.current.close();
      cancelAnimationFrame(animationFrameIdRef.current);
      if (frameBufferRef.current.src && frameBufferRef.current.src.startsWith('blob:')) {
        URL.revokeObjectURL(frameBufferRef.current.src);
      }
    };
  }, [streamUrl]);

  const toggleMaximize = (nextState) => {
    setIsMaximized(nextState);
    setShowGridMenu(false);
    setShowMaxMenu(false);
    if (onMaximizeChange) {
      onMaximizeChange(nextState);
    }
  };

  const handleLeftClick = (e) => {
    // Crucial: Stop close triggers if clicking inside the overlay UI components
    if (e.target.closest('.interactive-ui-overlay')) return;
    toggleMaximize(!isMaximized);
  };

  const handleRightClick = (e, isMaxContext) => {
    e.preventDefault();
    const container = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      x: e.clientX - container.left,
      y: e.clientY - container.top
    });

    if (isMaxContext) {
      setShowMaxMenu(true);
      setShowGridMenu(false);
    } else {
      setShowGridMenu(true);
      setShowMaxMenu(false);
    }
  };

  const togglePipeline = (e, pipelineKey) => {
    e.stopPropagation(); // Stop left click from minimizing/closing the player!
    
    const updatedState = { ...detections, [pipelineKey]: !detections[pipelineKey] };
    setDetections(updatedState);

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: "PIPELINE_MODIFICATION",
        camera: cameraName,
        config: updatedState
      }));
    }
  };

  // CORE STREAM UI COMPONENT INTERFACES
  const renderCoreContents = (currentCanvasRef, currentMenuRef, showMenu, isPortalContext) => {
    const showLoadingOverlay = connectionStatus === 'connecting' && (!isPortalContext || isMaximized);

    return (
      <>
        {/* Top Header Controls */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none interactive-ui-overlay">
          <div className="bg-[#111622]/90 backdrop-blur px-2.5 py-1 rounded border border-gray-700/40 text-[11px] font-medium text-gray-300 flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${connectionStatus === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
            {cameraName}
          </div>
          
          <div className="flex items-center gap-2">
            {connectionStatus === 'online' && (
              <div className="bg-[#111622]/90 backdrop-blur px-2 py-0.5 rounded border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
                {fps} FPS
              </div>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleMaximize(!isMaximized);
              }} 
              className="p-1 rounded bg-[#111622]/90 border border-gray-700/50 text-gray-400 hover:text-white transition-all duration-200 pointer-events-auto active:scale-95"
            >
              {isMaximized ? <ToggleIcon component={Minimize2} /> : <ToggleIcon component={Maximize2} />}
            </button>
          </div>
        </div>

        {/* Video Screen Output */}
        <canvas 
          ref={currentCanvasRef} 
          className="w-full h-full object-cover rounded-md animate-fade-in"
          style={{ opacity: connectionStatus === 'online' ? 1 : 0.2 }}
        />

        {/* Buffering Indicator */}
        {showLoadingOverlay && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#080B12]/80 backdrop-blur-sm">
            <Loader2 size={18} className="text-blue-500 animate-spin" />
            <span className="text-[11px] text-gray-400 font-mono">Synchronizing Matrix Buffers...</span>
          </div>
        )}

        {/* Failure Block */}
        {connectionStatus === 'offline' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#140D11]/95 p-4 text-center">
            <AlertCircle size={20} className="text-red-400" />
            <p className="text-xs font-medium text-gray-300">Telemetry Target Offline</p>
          </div>
        )}

        {/* AI Tag Trackers */}
        {connectionStatus === 'online' && (
          <div className="absolute bottom-3 left-3 z-10 flex gap-1.5 pointer-events-none interactive-ui-overlay">
            {detections.faceRecognition && <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">FACE_DET</span>}
            {detections.motionTracking && <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">MOT_TRACK</span>}
            {detections.nightEnhancement && <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">NV_ENH</span>}
          </div>
        )}

        {/* ISOLATED INTERACTIVE OPTIONS MENU OVERLAY */}
        {showMenu && (
          <div 
            ref={currentMenuRef}
            style={{ top: menuPosition.y, left: menuPosition.x }}
            className="absolute z-50 w-52 bg-[#121724]/95 backdrop-blur border border-gray-800 rounded-lg shadow-2xl p-2 font-sans interactive-ui-overlay animate-in fade-in zoom-in-95 duration-100"
            onClick={(e) => e.stopPropagation()} // Guard menu backdrop context from clicking through
          >
            <div className="px-2.5 py-1.5 text-[10px] uppercase font-bold text-gray-500 tracking-wider border-b border-gray-800/80 mb-1">
              Detection Pipelines
            </div>
            
            {['faceRecognition', 'motionTracking', 'nightEnhancement'].map((key) => {
              const labels = { faceRecognition: 'Face Recognition', motionTracking: 'Motion Tracking', nightEnhancement: 'Night Vision Enhancer' };
              const Icons = { faceRecognition: Shield, motionTracking: Eye, nightEnhancement: Moon };
              const colors = { faceRecognition: 'text-blue-400', motionTracking: 'text-amber-400', nightEnhancement: 'text-purple-400' };
              const ActiveIcon = Icons[key];

              return (
                <button 
                  key={key}
                  onClick={(e) => togglePipeline(e, key)}
                  className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-gray-300 hover:bg-gray-800/60 rounded transition-all duration-150 text-left mb-0.5 last:mb-0"
                >
                  <div className="flex items-center gap-2">
                    <ActiveIcon size={13} className={detections[key] ? colors[key] : "text-gray-500"} />
                    <span>{labels[key]}</span>
                  </div>
                  {detections[key] && <CheckCircle2 size={13} className="text-emerald-400" />}
                </button>
              );
            })}
          </div>
        )}
      </>
    );
  };

  return (
    <>
      {/* INLINE GRID VIEW CELL */}
      <div 
        onDoubleClick={handleLeftClick}
        onContextMenu={(e) => handleRightClick(e, false)}
        className={`relative w-full h-full bg-[#090C15] rounded-lg overflow-hidden border flex items-center justify-center group hover:border-gray-700 cursor-pointer transition-all duration-300 ${
          isMaximized ? 'border-transparent opacity-40' : 'border-gray-800/60 opacity-100'
        }`}
      >
        {renderCoreContents(canvasRef, menuRef, showGridMenu, false)}
      </div>

      {/* PORTAL PERSISTED VIEWPORT TRANSITION WRAPPER */}
      {createPortal(
        <div 
          className={`fixed inset-0 z-[10000] w-screen h-screen bg-[#06080E]/80 backdrop-blur-md flex items-center justify-center p-6 select-none transition-all duration-300 ease-out ${
            isMaximized ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={handleLeftClick}
          onContextMenu={(e) => handleRightClick(e, true)}
        >
          <div 
            className={`relative w-full h-full bg-[#090C15] rounded-xl overflow-hidden border border-gray-800 flex items-center justify-center shadow-2xl transition-all duration-300 ease-out transform ${
              isMaximized ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-4'
            }`}
          >
            {renderCoreContents(maxCanvasRef, maxMenuRef, showMaxMenu, true)}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

function ToggleIcon({ component: Component }) {
  return <Component size={14} />;
}


// import React, { useEffect, useRef, useState } from 'react';
// import { createPortal } from 'react-dom';
// import { 
//   AlertCircle, 
//   Loader2, 
//   Maximize2, 
//   Minimize2, 
//   Shield, 
//   Eye, 
//   Moon,
//   CheckCircle2
// } from 'lucide-react';

// export default function StreamCanvasPlayer({ streamUrl, cameraName, onMaximizeChange }) {
//   const canvasRef = useRef(null);
//   const maxCanvasRef = useRef(null);
//   const wsRef = useRef(null);
//   const frameBufferRef = useRef(new Image());
//   const animationFrameIdRef = useRef(null);
//   const menuRef = useRef(null);
//   const maxMenuRef = useRef(null);
  
//   const [connectionStatus, setConnectionStatus] = useState('connecting');
//   const [fps, setFps] = useState(0);
  
//   const [isMaximized, setIsMaximized] = useState(false);
//   const [showGridMenu, setShowGridMenu] = useState(false);
//   const [showMaxMenu, setShowMaxMenu] = useState(false);
//   const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

//   const [detections, setDetections] = useState({
//     faceRecognition: true,
//     motionTracking: false,
//     nightEnhancement: false,
//   });

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) setShowGridMenu(false);
//       if (maxMenuRef.current && !maxMenuRef.current.contains(e.target)) setShowMaxMenu(false);
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   useEffect(() => {
//     let frameCount = 0;
//     let lastFpsUpdate = performance.now();

//     const renderLoop = () => {
//       const canvas = canvasRef.current;
//       const maxCanvas = maxCanvasRef.current;
//       const img = frameBufferRef.current;

//       if (img.complete && img.naturalWidth > 0) {
//         if (canvas) {
//           if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
//             canvas.width = img.naturalWidth;
//             canvas.height = img.naturalHeight;
//           }
//           const ctx = canvas.getContext('2d');
//           ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
//         }
//         if (maxCanvas) {
//           if (maxCanvas.width !== img.naturalWidth || maxCanvas.height !== img.naturalHeight) {
//             maxCanvas.width = img.naturalWidth;
//             maxCanvas.height = img.naturalHeight;
//           }
//           const maxCtx = maxCanvas.getContext('2d');
//           maxCtx.drawImage(img, 0, 0, maxCanvas.width, maxCanvas.height);
//         }
//         frameCount++;
//       }

//       const now = performance.now();
//       if (now - lastFpsUpdate >= 1000) {
//         setFps(Math.round((frameCount * 1000) / (now - lastFpsUpdate)));
//         frameCount = 0;
//         lastFpsUpdate = now;
//       }
//       animationFrameIdRef.current = requestAnimationFrame(renderLoop);
//     };

//     const connectStreamWS = () => {
//       try {
//         setConnectionStatus('connecting');
//         wsRef.current = new WebSocket(streamUrl);
//         wsRef.current.binaryType = 'blob';

//         wsRef.current.onopen = () => {
//           setConnectionStatus('online');
//           animationFrameIdRef.current = requestAnimationFrame(renderLoop);
//         };

//         wsRef.current.onmessage = (event) => {
//           if (!(event.data instanceof Blob)) return;
//           const blobUrl = URL.createObjectURL(event.data);
//           const prevSrc = frameBufferRef.current.src;
//           frameBufferRef.current.src = blobUrl;
//           if (prevSrc && prevSrc.startsWith('blob:')) URL.revokeObjectURL(prevSrc);
//         };

//         wsRef.current.onclose = () => {
//           setConnectionStatus('offline');
//           cancelAnimationFrame(animationFrameIdRef.current);
//         };
//         wsRef.current.onerror = () => setConnectionStatus('offline');
//       } catch (e) {
//         setConnectionStatus('offline');
//       }
//     };

//     connectStreamWS();

//     return () => {
//       if (wsRef.current) wsRef.current.close();
//       cancelAnimationFrame(animationFrameIdRef.current);
//       if (frameBufferRef.current.src && frameBufferRef.current.src.startsWith('blob:')) {
//         URL.revokeObjectURL(frameBufferRef.current.src);
//       }
//     };
//   }, [streamUrl]);

//   const toggleMaximize = (nextState) => {
//     setIsMaximized(nextState);
//     setShowGridMenu(false);
//     setShowMaxMenu(false);
//     if (onMaximizeChange) onMaximizeChange(nextState);
//   };

//   const handleRightClick = (e, isMaxContext) => {
//     e.preventDefault();
//     const container = e.currentTarget.getBoundingClientRect();
//     setMenuPosition({
//       x: e.clientX - container.left,
//       y: e.clientY - container.top
//     });
//     if (isMaxContext) {
//       setShowMaxMenu(true);
//       setShowGridMenu(false);
//     } else {
//       setShowGridMenu(true);
//       setShowMaxMenu(false);
//     }
//   };

//   const togglePipeline = (e, pipelineKey) => {
//     e.stopPropagation();
//     const updatedState = { ...detections, [pipelineKey]: !detections[pipelineKey] };
//     setDetections(updatedState);

//     if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
//       wsRef.current.send(JSON.stringify({
//         type: "PIPELINE_MODIFICATION",
//         camera: cameraName,
//         config: updatedState
//       }));
//     }
//   };

//   const renderCoreContents = (currentCanvasRef, currentMenuRef, showMenu, isPortalContext) => {
//     const showLoadingOverlay = connectionStatus === 'connecting' && (!isPortalContext || isMaximized);
//     return (
//       <div 
//         className="relative w-full h-full bg-[#0E121B] rounded-lg overflow-hidden group border border-gray-800/80"
//         onContextMenu={(e) => handleRightClick(e, isPortalContext)}
//       >
//         <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none interactive-ui-overlay">
//           <div className="bg-[#111622]/90 backdrop-blur px-2.5 py-1 rounded border border-gray-700/40 text-[11px] font-medium text-gray-300 flex items-center gap-2">
//             <span className={`w-1.5 h-1.5 rounded-full ${connectionStatus === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
//             {cameraName}
//           </div>
//           <div className="flex items-center gap-2 pointer-events-auto">
//             {connectionStatus === 'online' && (
//               <div className="bg-[#111622]/90 backdrop-blur px-2 py-0.5 rounded border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
//                 {fps} FPS
//               </div>
//             )}
//             <button 
//               onClick={(e) => { e.stopPropagation(); toggleMaximize(!isMaximized); }} 
//               className="p-1 rounded bg-[#111622]/90 border border-gray-700/50 text-gray-400 hover:text-white transition-all pointer-events-auto active:scale-95"
//             >
//               {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
//             </button>
//           </div>
//         </div>

//         <canvas ref={currentCanvasRef} className="w-full h-full object-cover rounded-md" style={{ opacity: connectionStatus === 'online' ? 1 : 0.2 }} />

//         {showLoadingOverlay && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#080B12]/80 backdrop-blur-sm">
//             <Loader2 size={18} className="text-blue-500 animate-spin" />
//             <span className="text-[11px] text-gray-400 font-mono">Synchronizing Matrix Buffers...</span>
//           </div>
//         )}

//         {connectionStatus === 'offline' && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#140D11]/95 p-4 text-center">
//             <AlertCircle size={20} className="text-red-400" />
//             <p className="text-xs font-medium text-gray-300">Telemetry Target Offline</p>
//           </div>
//         )}

//         {connectionStatus === 'online' && (
//           <div className="absolute bottom-3 left-3 z-10 flex gap-1.5 pointer-events-none">
//             {detections.faceRecognition && <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">FACE_DET</span>}
//             {detections.motionTracking && <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">MOT_TRACK</span>}
//             {detections.nightEnhancement && <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">NV_ENH</span>}
//           </div>
//         )}

//         {showMenu && (
//           <div 
//             ref={currentMenuRef}
//             style={{ top: menuPosition.y, left: menuPosition.x }}
//             className="absolute z-50 w-52 bg-[#121724]/95 backdrop-blur border border-gray-800 rounded-lg shadow-2xl p-2 font-sans"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="px-2.5 py-1.5 text-[10px] uppercase font-bold text-gray-500 tracking-wider border-b border-gray-800/80 mb-1">
//               Detection Pipelines
//             </div>
//             {['faceRecognition', 'motionTracking', 'nightEnhancement'].map((key) => {
//               const labels = { faceRecognition: 'Face Recognition', motionTracking: 'Motion Tracking', nightEnhancement: 'Night Vision Enhancer' };
//               const Icons = { faceRecognition: Shield, motionTracking: Eye, nightEnhancement: Moon };
//               const colors = { faceRecognition: 'text-blue-400', motionTracking: 'text-amber-400', nightEnhancement: 'text-purple-400' };
//               const ActiveIcon = Icons[key];
//               return (
//                 <button 
//                   key={key}
//                   onClick={(e) => togglePipeline(e, key)}
//                   className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-gray-300 hover:bg-gray-800/60 rounded transition-all text-left mb-0.5 last:mb-0"
//                 >
//                   <div className="flex items-center gap-2">
//                     <ActiveIcon size={14} className={colors[key]} />
//                     <span>{labels[key]}</span>
//                   </div>
//                   {detections[key] && <CheckCircle2 size={12} className="text-emerald-400" />}
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <>
//       {renderCoreContents(canvasRef, menuRef, showGridMenu, false)}
//       {isMaximized && createPortal(
//         <div className="fixed inset-0 z-[9999] bg-[#080B12] p-6 animate-in fade-in duration-200">
//           {renderCoreContents(maxCanvasRef, maxMenuRef, showMaxMenu, true)}
//         </div>,
//         document.body
//       )}
//     </>
//   );
// }