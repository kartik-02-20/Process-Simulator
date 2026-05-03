import React, { useState } from 'react';
import ProcessTable from './ProcessTable';
import GanttChart from './GanttChart';
import ResultsTable from './ResultsTable';
import { fcfs, sjf, roundRobin, priorityScheduling, computeResults, computeMetrics } from './algorithms';

const ALGORITHMS = [
  { value: 'fcfs', label: 'FCFS — First Come First Served' },
  { value: 'sjf', label: 'SJF — Shortest Job First' },
  { value: 'rr', label: 'Round Robin' },
  { value: 'priority', label: 'Priority Scheduling (lower = higher)' },
];

const ALGO_INFO = {
  fcfs: 'Processes are executed in the order they arrive. Simple but can cause the "convoy effect" where short jobs wait behind long ones.',
  sjf: 'The process with the shortest burst time is selected next from the ready queue. Optimal for minimizing average waiting time (non-preemptive).',
  rr: 'Each process gets a fixed time quantum in circular order. Fair for all processes — great for time-sharing systems.',
  priority: 'Processes are scheduled based on priority number (lower number = higher priority). May cause starvation of low-priority processes.',
};

let pidCounter = 1;

function makeProcess(arrival = 0, burst = 3) {
  return { pid: `P${pidCounter++}`, arrival, burst, priority: 1 };
}

const defaultProcesses = [
  { pid: 'P1', arrival: 0, burst: 5, priority: 2 },
  { pid: 'P2', arrival: 1, burst: 3, priority: 1 },
  { pid: 'P3', arrival: 2, burst: 8, priority: 3 },
  { pid: 'P4', arrival: 3, burst: 2, priority: 2 },
];
pidCounter = 5;

export default function App() {
  const [processes, setProcesses] = useState(defaultProcesses);
  const [algo, setAlgo] = useState('fcfs');
  const [quantum, setQuantum] = useState(2);
  const [timeline, setTimeline] = useState(null);
  const [results, setResults] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState('');

  const addProcess = () => {
    setProcesses(prev => [...prev, makeProcess()]);
  };

  const updateProcess = (pid, field, value) => {
    setProcesses(prev =>
      prev.map(p => p.pid === pid ? { ...p, [field]: value } : p)
    );
  };

  const removeProcess = (pid) => {
    setProcesses(prev => prev.filter(p => p.pid !== pid));
  };

  const reset = () => {
    pidCounter = 1;
    setProcesses([]);
    setTimeline(null);
    setResults(null);
    setMetrics(null);
    setError('');
  };

  const loadExample = () => {
    pidCounter = 5;
    setProcesses([
      { pid: 'P1', arrival: 0, burst: 5, priority: 2 },
      { pid: 'P2', arrival: 1, burst: 3, priority: 1 },
      { pid: 'P3', arrival: 2, burst: 8, priority: 3 },
      { pid: 'P4', arrival: 3, burst: 2, priority: 2 },
    ]);
    setTimeline(null); setResults(null); setMetrics(null); setError('');
  };

  const run = () => {
    if (processes.length < 1) {
      setError('Add at least 1 process to run the simulation.');
      return;
    }
    setError('');
    let tl;
    if (algo === 'fcfs') tl = fcfs(processes);
    else if (algo === 'sjf') tl = sjf(processes);
    else if (algo === 'rr') tl = roundRobin(processes, quantum);
    else if (algo === 'priority') tl = priorityScheduling(processes);

    const res = computeResults(tl, processes);
    const met = computeMetrics(res, tl);
    setTimeline(tl);
    setResults(res);
    setMetrics(met);
  };

  const selectStyle = {
    padding: '8px 12px',
    background: '#1a1d27',
    border: '1px solid #2d3148',
    borderRadius: 8,
    color: '#e2e8f0',
    fontSize: 13,
    fontFamily: "'Inter', sans-serif",
    outline: 'none',
    cursor: 'pointer',
  };

  const btnBase = {
    padding: '8px 18px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
    transition: 'all 0.15s',
    border: '1px solid',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f1117', padding: '0 0 60px 0' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #12151f 0%, #1a1d2e 100%)',
        borderBottom: '1px solid #2d3148',
        padding: '28px 40px',
        marginBottom: 32,
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: 'linear-gradient(135deg, #378ADD, #7F77DD)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>⚙</div>
            <h1 style={{
              fontSize: 22, fontWeight: 600, color: '#f1f5f9',
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '-0.5px',
            }}>
              CPU Process Scheduler Simulator
            </h1>
          </div>
          <p style={{ color: '#64748b', fontSize: 13, marginLeft: 50 }}>
            Visualize FCFS · SJF · Round Robin · Priority Scheduling algorithms interactively
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px' }}>

        {/* Algorithm Config */}
        <div style={{
          background: '#12151f', borderRadius: 14, border: '1px solid #2d3148',
          padding: '20px 24px', marginBottom: 24,
        }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
            Algorithm Configuration
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <select value={algo} onChange={e => setAlgo(e.target.value)} style={{ ...selectStyle, minWidth: 260 }}>
              {ALGORITHMS.map(a => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>

            {algo === 'rr' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label style={{ fontSize: 13, color: '#94a3b8' }}>Time Quantum:</label>
                <input
                  type="number" min="1" max="20" value={quantum}
                  onChange={e => setQuantum(Math.max(1, parseInt(e.target.value) || 1))}
                  style={{ ...selectStyle, width: 70, textAlign: 'center' }}
                />
                <span style={{ fontSize: 12, color: '#64748b' }}>ms</span>
              </div>
            )}

            <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
              <button onClick={run} style={{
                ...btnBase, background: '#378ADD', color: '#fff', borderColor: '#378ADD',
              }}
                onMouseEnter={e => e.target.style.opacity = 0.85}
                onMouseLeave={e => e.target.style.opacity = 1}
              >
                ▶ Run Simulation
              </button>
              <button onClick={loadExample} style={{
                ...btnBase, background: 'transparent', color: '#94a3b8', borderColor: '#2d3148',
              }}
                onMouseEnter={e => e.target.style.borderColor = '#4a5568'}
                onMouseLeave={e => e.target.style.borderColor = '#2d3148'}
              >
                Load Example
              </button>
              <button onClick={reset} style={{
                ...btnBase, background: 'transparent', color: '#94a3b8', borderColor: '#2d3148',
              }}
                onMouseEnter={e => e.target.style.borderColor = '#4a5568'}
                onMouseLeave={e => e.target.style.borderColor = '#2d3148'}
              >
                Reset
              </button>
            </div>
          </div>

          {/* Info box */}
          <div style={{
            marginTop: 14, padding: '10px 14px',
            background: '#1a1d27', borderRadius: 8,
            borderLeft: '3px solid #378ADD',
            fontSize: 13, color: '#94a3b8', lineHeight: 1.6,
          }}>
            {ALGO_INFO[algo]}
          </div>
        </div>

        {/* Process Table */}
        <div style={{
          background: '#12151f', borderRadius: 14, border: '1px solid #2d3148',
          padding: '20px 24px', marginBottom: 24,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Processes ({processes.length})
            </div>
            <button onClick={addProcess} style={{
              ...btnBase, background: 'transparent', color: '#94a3b8', borderColor: '#2d3148',
              padding: '6px 14px', fontSize: 12,
            }}
              onMouseEnter={e => e.target.style.borderColor = '#4a5568'}
              onMouseLeave={e => e.target.style.borderColor = '#2d3148'}
            >
              + Add Process
            </button>
          </div>
          {algo === 'priority' && (
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>
              Priority: 1 = highest priority, 10 = lowest priority
            </div>
          )}
          <ProcessTable
            processes={processes}
            onChange={updateProcess}
            onRemove={removeProcess}
            showPriority={algo === 'priority'}
          />
        </div>

        {/* Error */}
        {error && (
          <div style={{
            padding: '12px 16px', background: '#1f1215', border: '1px solid #7f1d1d',
            borderRadius: 10, color: '#fca5a5', fontSize: 13, marginBottom: 20,
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {timeline && results && metrics && (
          <>
            {/* Metrics */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 14, marginBottom: 24,
            }}>
              {[
                { label: 'Avg Turnaround Time', value: metrics.avgTurnaround.toFixed(2), unit: 'ms', color: '#378ADD' },
                { label: 'Avg Waiting Time', value: metrics.avgWaiting.toFixed(2), unit: 'ms', color: '#1D9E75' },
                { label: 'CPU Utilization', value: metrics.cpuUtil.toFixed(1), unit: '%', color: '#7F77DD' },
                { label: 'Total Completion', value: metrics.totalTime, unit: 'ms', color: '#D85A30' },
              ].map(m => (
                <div key={m.label} style={{
                  background: '#12151f', borderRadius: 12,
                  border: '1px solid #2d3148', padding: '16px 20px',
                }}>
                  <div style={{ fontSize: 11, color: '#64748b', marginBottom: 6 }}>{m.label}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: 26, fontWeight: 600, color: m.color, fontFamily: "'JetBrains Mono', monospace" }}>
                      {m.value}
                    </span>
                    <span style={{ fontSize: 12, color: '#64748b' }}>{m.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Gantt Chart */}
            <div style={{
              background: '#12151f', borderRadius: 14, border: '1px solid #2d3148',
              padding: '20px 24px', marginBottom: 24,
            }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Gantt Chart
              </div>
              <GanttChart timeline={timeline} processes={processes} />
            </div>

            {/* Results Table */}
            <div style={{
              background: '#12151f', borderRadius: 14, border: '1px solid #2d3148',
              padding: '20px 24px', marginBottom: 24,
            }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Process Results
              </div>
              <ResultsTable results={results} processes={processes} showPriority={algo === 'priority'} />
            </div>

            {/* Formula Explanation */}
            <div style={{
              background: '#12151f', borderRadius: 14, border: '1px solid #2d3148',
              padding: '20px 24px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Formula Reference
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                {[
                  { name: 'Turnaround Time', formula: 'Finish Time − Arrival Time', color: '#378ADD' },
                  { name: 'Waiting Time', formula: 'Turnaround Time − Burst Time', color: '#1D9E75' },
                  { name: 'Response Time', formula: 'First Start − Arrival Time', color: '#7F77DD' },
                  { name: 'CPU Utilization', formula: 'Total Burst / Total Time × 100%', color: '#D85A30' },
                ].map(f => (
                  <div key={f.name} style={{
                    background: '#1a1d27', borderRadius: 8,
                    padding: '12px 14px', borderLeft: `3px solid ${f.color}`,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: f.color, marginBottom: 4 }}>{f.name}</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', fontFamily: "'JetBrains Mono', monospace" }}>{f.formula}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
