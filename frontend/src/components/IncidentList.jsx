const fmt = (d) => (d ? new Date(d).toLocaleString() : '-');

export default function IncidentList({ incidents }) {
  return (
    <div className="card">
      <h2>Incidents</h2>
      {incidents.length === 0 ? (
        <p className="muted">No incidents. Everything is calm.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Endpoint</th><th>Status</th><th>Started</th><th>Resolved</th><th>Failures</th></tr>
          </thead>
          <tbody>
            {incidents.map((i) => (
              <tr key={i._id}>
                <td>{i.endpointId?.name || 'Deleted endpoint'}</td>
                <td><span className={`badge badge-${i.status === 'open' ? 'down' : 'healthy'}`}>{i.status}</span></td>
                <td>{fmt(i.startedAt)}</td>
                <td>{fmt(i.resolvedAt)}</td>
                <td>{i.failureCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
