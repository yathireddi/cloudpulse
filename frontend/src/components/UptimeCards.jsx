export default function UptimeCards({ endpoints, stats }) {
  const byId = new Map(stats.map((s) => [s.endpointId, s]));
  if (endpoints.length === 0) return null;
  return (
    <div className="cards">
      {endpoints.map((ep) => {
        const s = byId.get(ep._id);
        return (
          <div className="card stat" key={ep._id}>
            <div className="stat-name">{ep.name}</div>
            <div className="stat-value">{s ? `${s.uptimePercent}%` : 'No data'}</div>
            <div className="muted">
              {s ? `24h uptime, avg ${s.avgLatencyMs} ms, ${s.totalChecks} checks` : '24h uptime'}
            </div>
          </div>
        );
      })}
    </div>
  );
}
