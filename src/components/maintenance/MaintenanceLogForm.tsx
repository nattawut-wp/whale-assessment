'use client';
import { useState } from 'react';

type NewLogData = {
  title: string;
  date: string;
  outcome: string;
};

const outcomeOptions = [
  { value: 'Resolved', label: '✅ Resolved', color: '#14532D', bg: '#DCFCE7' },
  { value: 'Ongoing', label: '🔄 Ongoing', color: '#78350F', bg: '#FEF3C7' },
  { value: 'Requires Escalation', label: '⚠️ Requires Escalation', color: '#7C3AED', bg: '#EDE9FE' },
];

export default function MaintenanceLogForm({
  onAddLog
}: {
  onAddLog: (data: NewLogData) => void
}) {
  const [newLog, setNewLog] = useState<NewLogData>({ title: '', date: '', outcome: 'Resolved' });
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newLog.title || !newLog.date) return;
    onAddLog(newLog);
    setNewLog({ title: '', date: '', outcome: 'Resolved' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    border: `2px solid ${focused === field ? '#F5C800' : '#EDD97A'}`,
    background: '#FFFFFF',
    color: '#3D2800',
    padding: '10px 14px',
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 500,
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxShadow: focused === field ? '0 0 0 3px rgba(245,200,0,0.2)' : 'none',
    fontFamily: 'inherit',
  });

  const labelStyle = {
    display: 'block' as const,
    fontSize: 12,
    fontWeight: 700,
    color: '#7A5500',
    marginBottom: 6,
    letterSpacing: '0.04em',
    textTransform: 'uppercase' as const,
  };

  return (
    <div>
      <h2 style={{ fontSize: 14, fontWeight: 700, color: '#3D2800', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span>📝</span> Add Log
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Title</label>
          <input
            type="text"
            required
            placeholder="e.g. Screen Replacement"
            style={inputStyle('title')}
            value={newLog.title}
            onFocus={() => setFocused('title')}
            onBlur={() => setFocused(null)}
            onChange={e => setNewLog({ ...newLog, title: e.target.value })}
          />
        </div>

        <div>
          <label style={labelStyle}>Date</label>
          <input
            type="date"
            required
            style={inputStyle('date')}
            value={newLog.date}
            onFocus={() => setFocused('date')}
            onBlur={() => setFocused(null)}
            onChange={e => setNewLog({ ...newLog, date: e.target.value })}
          />
        </div>

        <div>
          <label style={labelStyle}>Outcome</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {outcomeOptions.map(opt => (
              <label key={opt.value} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 12, cursor: 'pointer',
                border: `2px solid ${newLog.outcome === opt.value ? '#F5C800' : '#EDD97A'}`,
                background: newLog.outcome === opt.value ? opt.bg : '#FFFFFF',
                transition: 'all 0.2s',
              }}>
                <input
                  type="radio"
                  name="outcome"
                  value={opt.value}
                  checked={newLog.outcome === opt.value}
                  onChange={() => setNewLog({ ...newLog, outcome: opt.value })}
                  style={{ accentColor: '#F5C800', width: 16, height: 16 }}
                />
                <span style={{ fontSize: 13, fontWeight: 600, color: newLog.outcome === opt.value ? opt.color : '#7A5500' }}>
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            background: submitted ? '#22C55E' : 'linear-gradient(135deg, #F5C800, #E0A800)',
            color: submitted ? 'white' : '#3D2800',
            fontWeight: 800,
            fontSize: 14,
            padding: '12px 24px',
            borderRadius: 14,
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 4px 16px rgba(200,159,0,0.30)',
            fontFamily: 'inherit',
            letterSpacing: '0.02em',
          }}
        >
          {submitted ? '✓ Saved!' : 'Save Log →'}
        </button>
      </form>
    </div>
  );
}
