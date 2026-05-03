import React from 'react';
import { getColor } from './GanttChart';

const headerStyle = {
  padding: '10px 16px', textAlign: 'left',
  fontSize: 11, fontWeight: 500, color: '#64748b',
  textTransform: 'uppercase', letterSpacing: '0.08em',
  borderBottom: '1px solid #2d3148', background: '#1a1d27',
};
const cellStyle = {
  padding: '10px 16px', fontSize: 13,
  borderBottom: '1px solid #1e2130',
};

export default function ResultsTable({ results, processes, showPriority }) {
  return (
    <div style={{ borderRadius: 12, border: '1px solid #2d3148', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560 }}>
        <thead>
          <tr>
            <th style={headerStyle}>PID</th>
            <th style={headerStyle}>Arrival</th>
            <th style={headerStyle}>Burst</th>
            {showPriority && <th style={headerStyle}>Priority</th>}
            <th style={headerStyle}>Start</th>
            <th style={headerStyle}>Finish</th>
            <th style={headerStyle}>Turnaround</th>
            <th style={headerStyle}>Waiting</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => {
            const colorIdx = processes.findIndex(p => p.pid === r.pid);
            return (
              <tr key={r.pid}>
                <td style={cellStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      width: 10, height: 10, borderRadius: 3,
                      background: getColor(colorIdx < 0 ? i : colorIdx),
                      display: 'inline-block',
                    }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{r.pid}</span>
                  </div>
                </td>
                <td style={cellStyle}>{r.arrival}</td>
                <td style={cellStyle}>{r.burst}</td>
                {showPriority && <td style={cellStyle}>{r.priority}</td>}
                <td style={cellStyle}>{r.start}</td>
                <td style={cellStyle}>{r.finish}</td>
                <td style={{ ...cellStyle, color: '#378ADD', fontWeight: 500 }}>{r.turnaround}</td>
                <td style={{ ...cellStyle, color: '#1D9E75', fontWeight: 500 }}>{r.waiting}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
