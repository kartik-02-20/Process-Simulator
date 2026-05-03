import React from 'react';
import { getColor } from './GanttChart';

const inputStyle = {
  width: 70,
  padding: '5px 8px',
  background: '#1a1d27',
  border: '1px solid #2d3148',
  borderRadius: 6,
  color: '#e2e8f0',
  fontSize: 13,
  fontFamily: "'JetBrains Mono', monospace",
  outline: 'none',
};

export default function ProcessTable({ processes, onChange, onRemove, showPriority }) {
  return (
    <div style={{
      borderRadius: 12,
      border: '1px solid #2d3148',
      overflow: 'hidden',
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#1a1d27' }}>
            {['PID', 'Arrival Time', 'Burst Time', ...(showPriority ? ['Priority'] : []), 'Action'].map(h => (
              <th key={h} style={{
                padding: '10px 16px', textAlign: 'left',
                fontSize: 11, fontWeight: 500, color: '#64748b',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                borderBottom: '1px solid #2d3148',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {processes.map((p, i) => (
            <tr
              key={p.pid}
              style={{ borderBottom: '1px solid #1e2130' }}
            >
              <td style={{ padding: '10px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    width: 10, height: 10, borderRadius: 3,
                    background: getColor(i), display: 'inline-block', flexShrink: 0
                  }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, fontSize: 14 }}>
                    {p.pid}
                  </span>
                </div>
              </td>
              <td style={{ padding: '10px 16px' }}>
                <input
                  type="number" min="0" max="99"
                  value={p.arrival}
                  style={inputStyle}
                  onChange={e => onChange(p.pid, 'arrival', parseInt(e.target.value) || 0)}
                />
              </td>
              <td style={{ padding: '10px 16px' }}>
                <input
                  type="number" min="1" max="99"
                  value={p.burst}
                  style={inputStyle}
                  onChange={e => onChange(p.pid, 'burst', Math.max(1, parseInt(e.target.value) || 1))}
                />
              </td>
              {showPriority && (
                <td style={{ padding: '10px 16px' }}>
                  <input
                    type="number" min="1" max="10"
                    value={p.priority}
                    style={inputStyle}
                    onChange={e => onChange(p.pid, 'priority', Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </td>
              )}
              <td style={{ padding: '10px 16px' }}>
                <button
                  onClick={() => onRemove(p.pid)}
                  style={{
                    padding: '5px 12px', fontSize: 12,
                    background: 'transparent', border: '1px solid #e24b4a',
                    color: '#e24b4a', borderRadius: 6, cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={e => { e.target.style.background = '#3d1515'; }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; }}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {processes.length === 0 && (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#475569', fontSize: 13 }}>
          No processes yet. Click "Add Process" to get started.
        </div>
      )}
    </div>
  );
}
