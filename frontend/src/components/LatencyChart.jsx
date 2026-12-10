import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function LatencyChart({ stats }) {
  const data = stats.map((s) => ({ name: s.name, latency: s.avgLatencyMs }));
  return (
    <div className="card">
      <h2>Average latency (24h)</h2>
      {data.length === 0 ? (
        <p className="muted">No data yet. Latency appears after the first checks run.</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis unit=" ms" />
            <Tooltip />
            <Bar dataKey="latency" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
