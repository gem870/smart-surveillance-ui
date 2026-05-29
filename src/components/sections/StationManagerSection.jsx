

import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Shield, 
  PlusCircle, 
  Trash2, 
  Key, 
  Video, 
  Server, 
  Copy, 
  Check, 
  X, 
  Loader2,
  AlertCircle
} from 'lucide-react';

export default function StationManagerSection() {
  // LIVE DATABASE ROUTING TRACKER
  const [stationsArray, setStationsArray] = useState([]);
  
  // UX Interaction & Loading states
  const [initialLoading, setInitialLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Portal Management Modal parameters
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStationName, setNewStationName] = useState('');
  const [generatedTokenPayload, setGeneratedTokenPayload] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [modalCopied, setModalCopied] = useState(false);

  // BASE ROUTE MATCHING YOUR EXPRESS SERVER.JS EXACTLY
  const API_BASE_URL = `${import.meta.env.VITE_API_URL}/fleet/nodes` || 'http://localhost:8080/api/fleet/nodes';

  // Dynamic Header Grabber aligned with your exact AuthContext token footprint
  const getAuthHeaders = () => {
    const token = sessionStorage.getItem('surveillance_jwt');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  };

  // Synchronize topology mappings from database on component initialization
  useEffect(() => {
    fetchActiveStations();
  }, []);

  // 1. PIPELINE ROUTE: GET http://localhost:8080/api/fleet/nodes
  const fetchActiveStations = async () => {
    try {
      setInitialLoading(true);
      setError('');
      
      const response = await fetch(API_BASE_URL, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      
      if (response.status === 401 || response.status === 403) {
        throw new Error('Active session credentials invalid or missing. Ensure you are fully logged into the panel.');
      }
      
      if (!response.ok) {
        throw new Error(`Server Sync Error (Status Code: ${response.status})`);
      }
      
      const data = await response.json();
      // Safe assignment checks if the fleet array arrives direct or wrapped inside an object
      setStationsArray(Array.isArray(data) ? data : data.nodes || []);
    } catch (err) {
      console.error("Topology synchronization failure:", err);
      setError(err.message || 'Failed to synchronize network topology clusters from database.');
    } finally {
      setInitialLoading(false);
    }
  };

  // 2. PIPELINE ROUTE: POST http://localhost:8080/api/fleet/nodes
  const handleProvisionStationSubmit = async (e) => {
    e.preventDefault();
    if (!newStationName.trim()) return;

    setError('');
    setSuccessMsg('');
    setActionLoading(true);

    try {
      const rawName = newStationName.trim();
      const parts = rawName.split(' - ');
      const setupName = parts[0];
      const locationDisplay = parts[1] || 'Default Regional Hub Edge';

      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ setupName, locationDisplay })
      });

      if (!response.ok) {
        throw new Error(`Node processing request rejected by server with code: ${response.status}`);
      }

      const serverPayload = await response.json();
      const createdNode = serverPayload.node;

      if (createdNode) {
        setStationsArray(prev => [createdNode, ...prev]);
        setGeneratedTokenPayload(createdNode.deploymentToken);
        setNewStationName('');
        setSuccessMsg(`Regional Node "${setupName}" successfully recorded inside server index.`);
      } else {
        // Fallback fallback state if structural matching properties differ
        await fetchActiveStations();
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error("Provisioning failure:", err);
      setError(`Action interrupted: ${err.message}`);
      setIsModalOpen(false);
    } finally {
      setActionLoading(false);
    }
  };

  // 3. PIPELINE ROUTE: DELETE http://localhost:8080/api/fleet/nodes/:nodeId
  const handleRevokeStation = async (nodeId, stationName) => {
    const doubleCheck = window.confirm(
      `CRITICAL WARNING: Are you sure you want to revoke the credentials for [${stationName}]?\n\nAll local UI frame pipelines streaming under this hash signature will be rejected.`
    );
    if (!doubleCheck) return;

    setError('');
    setSuccessMsg('');

    try {
      // Maps explicitly down across the full path variable layout your server demands
      const response = await fetch(`${API_BASE_URL}/${nodeId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Server returned denial code context status: ${response.status}`);
      }

      setStationsArray(prev => prev.filter(stn => stn._id !== nodeId));
      setSuccessMsg(`Access signatures for [${stationName}] successfully purged.`);
    } catch (err) {
      console.error("Purging structural failure:", err);
      setError(`Failed to invalidate setup node endpoint structure references. (${err.message})`);
    }
  };

  // Clipboard Utilities
  const copyCardText = (text, tokenId) => {
    navigator.clipboard.writeText(text);
    setCopiedId(tokenId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyModalText = (text) => {
    navigator.clipboard.writeText(text);
    setModalCopied(true);
    setTimeout(() => setModalCopied(false), 2000);
  };

  const totalAggregatedFeeds = stationsArray.reduce((acc, curr) => acc + (curr.cameras?.length || 0), 0);

  return (
    <div className="p-8 text-gray-200 min-h-screen bg-[#080B12] font-sans selection:bg-blue-500/30 selection:text-white">
      
      {/* SECTION HEADER ZONE */}
      <div className="mb-8 border-b border-gray-800/80 pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 select-none">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Layers className="text-blue-500" size={22} />
            Central Station Provisioning Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Generate unique authorization signatures for regional setups to feed back camera stream frames to this central layout dashboard.
          </p>
        </div>
      </div>

      {/* DYNAMIC NOTIFICATION BARS */}
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2 mb-6 animate-in fade-in duration-200">
          <AlertCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2 mb-6 animate-in fade-in duration-200">
          <Check size={14} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
        
        {/* SIDE BAR PANEL: ADMIN OVERSEER CARD */}
        <div className="bg-[#111622] border border-gray-800 rounded-xl p-5 space-y-6 shadow-xl select-none">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
              <Shield size={20} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide">Admin Overseer</h2>
              <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 mt-1 inline-block uppercase">
                Central Controller
              </span>
            </div>
          </div>

          <div className="border-t border-gray-800/60 my-4" />

          {/* Aggregated Topology Stats */}
          <div className="space-y-3">
            <div className="p-3 bg-[#0B0F19] rounded-lg border border-gray-800/80">
              <span className="text-[10px] text-gray-500 font-mono block uppercase tracking-wider font-semibold">Active Linked Regions</span>
              <span className="text-base font-bold font-mono text-white mt-1 block">
                {initialLoading ? '...' : `${stationsArray.length} ${stationsArray.length === 1 ? 'Station Gateway' : 'Station Gateways'}`}
              </span>
            </div>
            <div className="p-3 bg-[#0B0F19] rounded-lg border border-gray-800/80">
              <span className="text-[10px] text-gray-500 font-mono block uppercase tracking-wider font-semibold">Total Aggregated Cameras</span>
              <span className="text-base font-bold font-mono text-blue-400 mt-1 block">
                {initialLoading ? '...' : `${totalAggregatedFeeds} Active Feeds`}
              </span>
            </div>
            <div className="p-2.5 text-[11px] text-gray-500 font-sans leading-relaxed text-center border border-dashed border-gray-800 rounded-lg">
              Authorized configurations are bound to this root dashboard canvas context instance.
            </div>
          </div>
        </div>

        {/* REGIONAL MATRIX WORKSPACE PANEL */}
        <div className="xl:col-span-3 space-y-5">
          <div className="flex items-center justify-between p-4 bg-[#111622] border border-gray-800 rounded-xl shadow-md select-none">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide">Regional Setup Gateways</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Every external physical location setup requires an isolated security token signature.</p>
              <p className="text-[11px] text-yellow-400 mt-2">
                <span className="font-bold">Note:</span> Using a single token across multiple stations will cause all linked feeds to be rejected if one station's token is revoked. Always generate unique tokens for each physical setup location to maintain granular control over your network topology.
              </p>
            </div>
            <button 
              onClick={() => {
                setError('');
                setGeneratedTokenPayload('');
                setIsModalOpen(true);
              }}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shrink-0"
            >
              <PlusCircle size={14} />
              Provision New Station
            </button>
          </div>

          {/* RENDERING GRID FOR LIVE ENDPOINTS */}
          {initialLoading ? (
            <div className="p-16 text-center border border-gray-800/40 bg-[#111622]/40 rounded-xl select-none flex flex-col items-center justify-center gap-2">
              <Loader2 size={24} className="animate-spin text-blue-500" />
              <p className="text-xs text-gray-400 font-mono tracking-wide">Querying hardware topology layout maps from MongoDB...</p>
            </div>
          ) : stationsArray.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stationsArray.map((stn) => (
                <div key={stn._id} className="bg-[#111622] border border-gray-800 rounded-xl p-5 flex flex-col justify-between hover:border-gray-700/80 transition-all shadow-lg group">
                  <div>
                    <div className="flex items-start justify-between border-b border-gray-800/60 pb-3 mb-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-2 bg-[#0B0F19] border border-gray-800 rounded-lg text-gray-400 group-hover:text-blue-400 transition-colors shrink-0 select-none">
                          <Server size={15} />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-gray-200 truncate tracking-tight">{stn.setupName}</h4>
                          <span className="text-[10px] text-gray-500 font-mono block mt-0.5 select-none">{stn.locationDisplay || 'Unknown Region'}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleRevokeStation(stn._id, stn.setupName)}
                        className="p-2 bg-gray-800/20 hover:bg-red-500/10 border border-gray-800/60 hover:border-red-500/20 text-gray-500 hover:text-red-400 rounded-lg transition-all select-none"
                        title="Revoke Station Access"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    {/* Telemetry Operational Status Checks */}
                    <div className="flex items-center justify-between bg-[#0B0F19] border border-gray-800/60 px-3 py-2 rounded-lg mb-4 text-xs select-none">
                      <span className="text-gray-500 font-mono text-[10px] uppercase font-semibold">Gateway Core State:</span>
                      <span className={`font-bold flex items-center gap-1.5 uppercase font-mono text-[11px] ${stn.status === 'online' ? 'text-emerald-400' : 'text-gray-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${stn.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-gray-600'}`} />
                        {stn.status || 'offline'} ({stn.cameras?.length || 0} Streams Linked)
                      </span>
                    </div>
                  </div>

                  {/* Node Token Footprint Box */}
                  <div>
                    <label className="text-[9px] uppercase font-mono tracking-wider text-gray-500 block mb-1 font-semibold select-none">
                      Authorization Node Key Identifier
                    </label>
                    <div className="flex items-center gap-2 bg-[#0B0F19] border border-gray-800/80 rounded-lg p-2 font-mono text-xs text-gray-400">
                      <Key size={12} className="text-gray-600 shrink-0" />
                      <span className="flex-1 truncate tracking-tight text-gray-400 font-mono text-[11px]">
                        {stn.deploymentToken || '••••••••••••••••••••••••••••••••'}
                      </span>
                      {stn.deploymentToken && (
                        <button 
                          type="button"
                          onClick={() => copyCardText(stn.deploymentToken, stn._id)}
                          className="p-1 hover:bg-gray-800 rounded text-gray-500 hover:text-white transition-colors shrink-0"
                          title="Copy Key Hash"
                        >
                          {copiedId === stn._id ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="p-16 text-center border border-dashed border-gray-800 rounded-xl select-none">
              <Key className="text-gray-700 mx-auto mb-3" size={28} />
              <p className="text-sm font-semibold text-gray-400">No Regional Handshakes Connected</p>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                Provision your first cluster station node access token block to link secure remote C++ frame pipelines to this central controller display.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* --- MODAL POPUP MODES: GATEWAY PORTAL PROVISIONING --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#06080E]/80 backdrop-blur-sm flex items-center justify-center p-4">
          
          {!generatedTokenPayload ? (
            /* PHASE A: NAME THE TARGET REGION */
            <form 
              onSubmit={handleProvisionStationSubmit}
              className="bg-[#111622] border border-gray-800 rounded-xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95 duration-150 text-left"
            >
              <div className="flex items-center justify-between border-b border-gray-800/60 pb-3 mb-4 select-none">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Server className="text-blue-500" size={16} />
                  Authorize Regional Deployment
                </h3>
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-300 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-xs text-gray-400 mb-4 leading-relaxed select-none">
                Assign an outpost structural identifier label signature configuration layout using the combined string standard: <span className="text-gray-300 font-mono text-[11px] bg-gray-800 px-1 py-0.5 rounded">Setup Name - Location Display</span>.
              </p>

              <div className="mb-6">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block mb-1.5 font-semibold select-none">Station Format String</label>
                <input 
                  type="text"
                  placeholder="e.g. Station C - Port Harcourt Outpost"
                  required
                  disabled={actionLoading}
                  value={newStationName}
                  onChange={(e) => setNewStationName(e.target.value)}
                  className="w-full bg-[#0B0F19] border border-gray-800 focus:border-blue-500 text-gray-100 placeholder-gray-600 rounded-lg px-3 py-2 text-xs font-sans transition-colors outline-none font-medium"
                />
              </div>

              <div className="flex gap-2 justify-end text-xs font-medium select-none">
                <button 
                  type="button"
                  disabled={actionLoading}
                  onClick={() => {
                    setIsModalOpen(false);
                    setNewStationName('');
                  }}
                  className="px-4 py-2 rounded-lg bg-transparent hover:bg-gray-800 text-gray-400 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={actionLoading}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all shadow flex items-center gap-1.5 min-w-[120px] justify-center"
                >
                  {actionLoading ? (
                    <>
                      <Loader2 size={12} className="animate-spin" />
                      Signing Hash...
                    </>
                  ) : (
                    'Generate Token'
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* PHASE B: EXPOSE KEY DATA & ENCOURAGE COPY TO BUFFER */
            <div className="bg-[#111622] border border-gray-800 rounded-xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95 duration-150 text-left">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2 select-none">
                <Key className="text-emerald-400" size={16} />
                Access Configuration Token Ready
              </h3>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed select-none">
                Copy this secure edge signature token string and insert it inside your remote machine node core runtime context configuration. This data block <span className="text-amber-400 font-semibold">cannot be viewed again</span> once this portal layer hides.
              </p>
              
              <div className="flex items-center gap-2 bg-[#0B0F19] border border-gray-800 p-3 rounded-lg font-mono text-xs mb-6 overflow-hidden">
                <input 
                  type="text" 
                  readOnly 
                  value={generatedTokenPayload} 
                  className="bg-transparent border-none outline-none text-emerald-400 flex-1 truncate font-mono select-all text-[11px]"
                />
                <button 
                  type="button"
                  onClick={() => copyModalText(generatedTokenPayload)}
                  className="p-2 rounded bg-gray-800 hover:bg-gray-700/80 text-gray-400 hover:text-white transition-colors shrink-0 select-none"
                  title="Copy Token String"
                >
                  {modalCopied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                </button>
              </div>

              <button 
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  setGeneratedTokenPayload('');
                }}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-xs font-semibold tracking-wide transition-all border border-gray-700 select-none"
              >
                Secure System Buffer and Close Panel
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}