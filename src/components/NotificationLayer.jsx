import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';

// --- CONSTANTS & CONFIG ---
const MAX_INFO_ITEMS = 100;
const TOAST_TIMEOUTS = {
  info: 3000,
  warning: 7000,
  critical: 0, // 0 means persistent / manual close only
};

// --- ACTION TYPES ---
const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
const DISMISS_TOAST = 'DISMISS_TOAST';
const ACKNOWLEDGE_CRITICAL = 'ACKNOWLEDGE_CRITICAL';
const PRUNE_INFO_LOGS = 'PRUNE_INFO_LOGS';
const CLEAR_ALL_HISTORY = 'CLEAR_ALL_HISTORY';
const TICK_RELATIVE_TIME = 'TICK_RELATIVE_TIME';

const NotificationContext = createContext(null);

// --- REDUCER LOGIC ---
function notificationReducer(state, action) {
  switch (action.type) {
    case ADD_NOTIFICATION: {
      const { type, title, message, edgeTimestamp } = action.payload;
      const id = action.payload.id || crypto.randomUUID();
      
      // Look for a matching active notification to deduplicate rapid events
      const existingIdx = state.history.findIndex(
        n => n.title === title && n.type === type && !n.acknowledged && (Date.now() - n.receivedAt < 10000)
      );

      let updatedHistory = [...state.history];
      let updatedToasts = [...state.toasts];

      if (existingIdx > -1) {
        // Increment count of the duplicated item
        const existingItem = updatedHistory[existingIdx];
        const updatedItem = {
          ...existingItem,
          count: (existingItem.count || 1) + 1,
          edgeTimestamp: edgeTimestamp || new Date().toISOString(),
          receivedAt: Date.now()
        };
        updatedHistory[existingIdx] = updatedItem;
        
        // Refresh its toast window if it exists
        const toastIdx = updatedToasts.findIndex(t => t.id === existingItem.id);
        if (toastIdx > -1) updatedToasts[toastIdx] = updatedItem;
      } else {
        // Insert brand new notification
        const newAlert = {
          id,
          type,
          title,
          message,
          edgeTimestamp: edgeTimestamp || new Date().toISOString(),
          receivedAt: Date.now(),
          acknowledged: false,
          count: 1
        };
        updatedHistory = [newAlert, ...updatedHistory];
        updatedToasts = [...updatedToasts, newAlert];
      }

      // Auto-pruning low-priority Info logs to prevent DOM bloat
      const infoLogs = updatedHistory.filter(n => n.type === 'info');
      if (infoLogs.length > MAX_INFO_ITEMS) {
        let itemsToRemove = infoLogs.length - MAX_INFO_ITEMS;
        updatedHistory = updatedHistory.filter(n => {
          if (n.type === 'info' && itemsToRemove > 0) {
            itemsToRemove--;
            return false;
          }
          return true;
        });
      }

      return { ...state, history: updatedHistory, toasts: updatedToasts };
    }

    case DISMISS_TOAST:
      return {
        ...state,
        toasts: state.toasts.filter(t => t.id !== action.payload)
      };

    case ACKNOWLEDGE_CRITICAL:
      return {
        ...state,
        history: state.history.map(n => 
          n.id === action.payload ? { ...n, acknowledged: true, acknowledgedAt: Date.now() } : n
        ),
        toasts: state.toasts.filter(t => t.id !== action.payload)
      };

    case CLEAR_ALL_HISTORY:
      // Keep warnings and unacknowledged criticals, wipe everything else
      return {
        ...state,
        history: state.history.filter(n => n.type === 'critical' && !n.acknowledged)
      };

    case TICK_RELATIVE_TIME:
      // Triggers state refresh to re-evaluate the human-readable relative time strings
      return { ...state, ticker: state.ticker + 1 };

    default:
      return state;
  }
}

// --- PROVIDER COMPONENT ---
export function NotificationProvider({ children }) {
  const [state, dispatch] = useReducer(notificationReducer, {
    toasts: [],
    history: [],
    ticker: 0
  });

  // Centralized ticker interval (ticks every 30s to update "X min ago" strings)
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: TICK_RELATIVE_TIME });
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const triggerAlert = useCallback((notification) => {
    dispatch({ type: ADD_NOTIFICATION, payload: notification });
  }, []);

  const dismissToast = useCallback((id) => {
    dispatch({ type: DISMISS_TOAST, payload: id });
  }, []);

  const acknowledgeCritical = useCallback((id) => {
    dispatch({ type: ACKNOWLEDGE_CRITICAL, payload: id });
  }, []);

  const clearHistory = useCallback(() => {
    dispatch({ type: CLEAR_ALL_HISTORY });
  }, []);

  return (
    <NotificationContext.Provider value={{ 
      toasts: state.toasts, 
      history: state.history, 
      triggerAlert, 
      dismissToast, 
      acknowledgeCritical, 
      clearHistory 
    }}>
      {children}
      <ToastOverlay />
    </NotificationContext.Provider>
  );
}

// --- HELPER TIME UTILITY ---
function formatRelativeTime(timestampMs) {
  const diff = Date.now() - timestampMs;
  const secs = Math.floor(diff / 1000);
  if (secs < 5) return 'Just now';
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  return `${hours}h ago`;
}

// --- SUB-COMPONENT: TOAST CARD ---
function ToastCard({ alert }) {
  const { dismissToast, acknowledgeCritical } = useNotificationSystem();
  
  useEffect(() => {
    const timeoutDuration = TOAST_TIMEOUTS[alert.type];
    if (timeoutDuration === 0) return; // Sticky alert, requires user click

    const timer = setTimeout(() => {
      dismissToast(alert.id);
    }, timeoutDuration);

    return () => clearTimeout(timer);
  }, [alert.id, alert.type, dismissToast]);

  const styles = {
    info: { bg: '#1e293b', border: '1px solid #38bdf8', text: '#f8fafc' },
    warning: { bg: '#1e293b', border: '1px solid #f59e0b', text: '#f8fafc' },
    critical: { bg: '#7f1d1d', border: '1px solid #ef4444', text: '#fef2f2' }
  }[alert.type];

  return (
    <div style={{
      background: styles.bg,
      borderLeft: `4px solid ${styles.border.split(' ')[2]}`,
      padding: '12px 16px',
      borderRadius: '6px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
      color: styles.text,
      minWidth: '280px',
      maxWidth: '400px',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      transition: 'all 0.2s ease-in-out'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <strong style={{ fontSize: '14px', fontWeight: '600' }}>
          {alert.title} {alert.count > 1 && `(${alert.count})`}
        </strong>
        <button 
          onClick={() => alert.type === 'critical' ? acknowledgeCritical(alert.id) : dismissToast(alert.id)}
          style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', opacity: 0.6 }}
        >
          ✕
        </button>
      </div>
      <p style={{ margin: 0, fontSize: '13px', opacity: 0.85 }}>{alert.message}</p>
      <span style={{ fontSize: '11px', opacity: 0.5, alignSelf: 'flex-end' }}>
        {formatRelativeTime(alert.receivedAt)}
      </span>
    </div>
  );
}

// --- SUB-COMPONENT: TOAST CONTAINER CONTAINER ---
function ToastOverlay() {
  const { toasts } = useNotificationSystem();
  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      pointerEvents: 'auto'
    }}>
      {toasts.map(toast => (
        <ToastCard key={toast.id} alert={toast} />
      ))}
    </div>
  );
}

// --- EXPORTABLE HOOK ---
export function useNotificationSystem() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationSystem must be used within a NotificationProvider');
  }
  return context;
}