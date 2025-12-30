import React, { useEffect, useState } from 'react';
import { fetchAlerts } from './services/weatherApi';
import AlertFeed from './components/AlertFeed';

function App() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await fetchAlerts();
        setAlerts(data);
      } catch (err) {
        setError('Failed to load weather alerts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadAlerts();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Active Weather Alerts</h1>
        <p>National Weather Service Feed</p>
      </header>
      <main>
        {loading && <div className="loading-spinner">Loading alerts...</div>}
        {error && <div className="error-message">{error}</div>}
        {!loading && !error && <AlertFeed alerts={alerts} />}
      </main>
    </div>
  );
}

export default App;
