

import { useEffect } from 'react';
import { useNotificationSystem } from '../components/NotificationLayer';

export function useEdgeStream(url) {
  const { triggerAlert } = useNotificationSystem();

  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      // If server signals that prepaid usage data expired or dropped
      if (data.type === 'TOKEN_DEPLETED') {
        triggerAlert({
          type: 'critical',
          title: 'Sovereignty Meter Empty',
          message: `Stream calculation terminated on Node ${data.nodeId}. Re-up required.`,
          edgeTimestamp: data.timestamp
        });
      }
    };

    ws.onerror = () => {
      triggerAlert({
        type: 'warning',
        title: 'Edge Socket Error',
        message: 'Pipeline dropped frames. Attempting warm handshake retry...'
      });
    };

    return () => ws.close();
  }, [url, triggerAlert]);
}