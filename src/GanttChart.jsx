import React from 'react';

const COLORS = [
  '#378ADD', '#1D9E75', '#D85A30', '#D4537E',
  '#7F77DD', '#639922', '#BA7517', '#E24B4A',
  '#5DCAA5', '#888780',
];
const TEXT_ON_COLORS = [
  '#cce4f8', '#c1edd9', '#f8d5c9', '#f5cad8',
  '#dddcf5', '#d8edb8', '#f5ddb3', '#fac9c9',
  '#c5f0e8', '#e0dfdb',
];

export function getColor(idx) { return COLORS[idx % COLORS.length]; }
export function getTextOnColor(idx) { return TEXT_ON_COLORS[idx % TEXT_ON_COLORS.length]; }

export default function GanttChart({ timeline, processes }) {
  if (!timeline || timeline.length === 0) return null;

  const start0 = timeline[0].start;
  const total = timeline[timeline.length - 1].end - start0;

  const ticks = [...new Set([timeline[0].start, ...timeline.map(b => b.end)])];

  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      {/* Gantt Bars */}
      <div
        style={{
          display: 'flex',
          height: 52,
          borderRadius: 10,
          overflow: 'hidden',
          border: '1px solid #2a2d3e',
          minWidth: 400,
        }}
      >
        {timeline.map((blk, i) => {
          const pct = ((blk.end - blk.start) / total) * 100;
          const colorIdx = processes.findIndex(p => p.pid === blk.pid);
          const bg = getColor(colorIdx < 0 ? i : colorIdx);
          const tc = getTextOnColor(colorIdx < 0 ? i : colorIdx);
          return (
            <div
              key={i}
              title={`${blk.pid}: ${blk.start} → ${blk.end} (${blk.end - blk.start}ms)`}
              style={{
                width: `${pct}%`,
                background: bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 600,
                color: tc,
                fontFamily: "'JetBrains Mono', monospace",
                borderRight: '1px solid rgba(0,0,0,0.2)',
                flexShrink: 0,
                cursor: 'default',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = 0.8)}
              onMouseLeave={e => (e.currentTarget.style.opacity = 1)}
            >
              {pct > 4 ? blk.pid : ''}
            </div>
          );
        })}
      </div>

      {/* Time Axis */}
      <div style={{ position: 'relative', height: 22, minWidth: 400, marginTop: 4 }}>
        {ticks.map(tick => {
          const pct = ((tick - start0) / total) * 100;
          return (
            <span
              key={tick}
              style={{
                position: 'absolute',
                left: `${pct}%`,
                transform: 'translateX(-50%)',
                fontSize: 10,
                color: '#64748b',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {tick}
            </span>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
        {processes.map((p, i) => (
          <div key={p.pid} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94a3b8' }}>
            <span style={{
              width: 10, height: 10, borderRadius: 3,
              background: getColor(i), display: 'inline-block'
            }} />
            {p.pid}
          </div>
        ))}
      </div>
    </div>
  );
}
