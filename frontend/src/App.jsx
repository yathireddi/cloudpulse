import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import StatusBadge from './components/StatusBadge';
import EndpointForm from './components/EndpointForm';
import UptimeCards from './components/UptimeCards';
import LatencyChart from './components/LatencyChart';
import IncidentList from './components/IncidentList';

const POLL_MS = 10000; // polling, not websockets (documented limitation)

export default function App() {
  const [endpoints, setEndpoints] = useState([]);
  const [stats, setStats] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [eps, st, inc] = await Promise.all([api.listEndpoints(), api.getStats(), api.listIncidents()]);
      setEndpoints(eps);
      setStats(st);
      setIncidents(inc);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, POLL_MS);
    return () => clearInterval(timer);
  }, [load]);

  async function toggleActive(ep) {
    try { await api.updateEndpoint(ep._id, { isActive: !ep.isActive }); await load(); }
    catch (err) { setError(err.message); }
  }

  async function remove(ep) {
    if (!window.confirm(`Delete "${ep.name}" and its history?`)) return;
    try { await api.deleteEndpoint(ep._id); await load(); }
    catch (err) { setError(err.message); }
  }

  return (
    <div className="container">
      <header><h1>CloudPulse</h1><p className="muted">API uptime, latency and incident monitor</p></header>

      {error && <div className="banner">Could not reach the server: {error}</div>}
      {loading ? <p>Loading...</p> : (
        <>
          <UptimeCards endpoints={endpoints} stats={stats} />
          <LatencyChart stats={stats} />

          <div className="card">
            <h2>Endpoints</h2>
            {endpoints.length === 0 ? <p className="muted">No endpoints yet. Add one below.</p> : (
              <table>
                <thead><tr><th>Name</th><th>URL</th><th>Status</th><th>Interval</th><th></th></tr></thead>
                <tbody>
                  {endpoints.map((ep) => (
                    <tr key={ep._id} className={ep.isActive ? '' : 'inactive'}>
                      <td>{ep.name}</td>
                      <td className="url">{ep.method} {ep.url}</td>
                      <td><StatusBadge status={ep.currentStatus} /></td>
                      <td>{ep.intervalSeconds}s</td>
                      <td className="actions">
                        <button className="link" onClick={() => toggleActive(ep)}>{ep.isActive ? 'Pause' : 'Resume'}</button>
                        <button className="link danger" onClick={() => remove(ep)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <IncidentList incidents={incidents} />
        </>
      )}
      <EndpointForm onCreated={load} />
    </div>
  );
}
