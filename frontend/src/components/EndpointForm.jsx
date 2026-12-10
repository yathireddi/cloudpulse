import { useState } from 'react';
import { api } from '../api';

const empty = { name: '', url: '', method: 'GET', expectedStatus: 200, timeoutMs: 5000, intervalSeconds: 60 };

export default function EndpointForm({ onCreated }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setNumber = (key) => (e) => setField(key, Number(e.target.value));

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      await api.createEndpoint(form);
      setForm(empty);
      onCreated();
    } catch (err) {
      setErrors(err.details?.length ? err.details : [err.message]);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add endpoint</h2>
      <label>Name<input value={form.name} onChange={(e) => setField('name', e.target.value)} required /></label>
      <label>URL<input value={form.url} onChange={(e) => setField('url', e.target.value)} placeholder="https://api.example.com/health" required /></label>
      <div className="row">
        <label>Method
          <select value={form.method} onChange={(e) => setField('method', e.target.value)}>
            <option>GET</option><option>HEAD</option><option>POST</option>
          </select>
        </label>
        <label>Expected status<input type="number" value={form.expectedStatus} onChange={setNumber('expectedStatus')} /></label>
        <label>Timeout (ms)<input type="number" value={form.timeoutMs} onChange={setNumber('timeoutMs')} /></label>
        <label>Interval (s)<input type="number" value={form.intervalSeconds} onChange={setNumber('intervalSeconds')} /></label>
      </div>
      {errors.length > 0 && <ul className="error">{errors.map((m) => <li key={m}>{m}</li>)}</ul>}
      <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add endpoint'}</button>
    </form>
  );
}
