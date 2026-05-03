// ─── Scheduling Algorithms ──────────────────────────────────────────────────

export function fcfs(processes) {
  const sorted = [...processes].sort(
    (a, b) => a.arrival - b.arrival || a.pid.localeCompare(b.pid)
  );
  const timeline = [];
  let t = 0;
  for (const p of sorted) {
    if (t < p.arrival) t = p.arrival;
    timeline.push({ pid: p.pid, start: t, end: t + p.burst });
    t += p.burst;
  }
  return timeline;
}

export function sjf(processes) {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  let t = 0;
  const done = new Set();
  const timeline = [];
  while (done.size < processes.length) {
    const avail = sorted.filter(p => !done.has(p.pid) && p.arrival <= t);
    if (!avail.length) { t++; continue; }
    avail.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
    const p = avail[0];
    timeline.push({ pid: p.pid, start: t, end: t + p.burst });
    t += p.burst;
    done.add(p.pid);
  }
  return timeline;
}

export function roundRobin(processes, quantum) {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  const rem = Object.fromEntries(processes.map(p => [p.pid, p.burst]));
  const queue = [];
  const added = new Set();
  let t = 0;
  let idx = 0;
  const timeline = [];

  while (true) {
    while (idx < sorted.length && sorted[idx].arrival <= t) {
      if (!added.has(sorted[idx].pid)) {
        queue.push(sorted[idx]);
        added.add(sorted[idx].pid);
      }
      idx++;
    }
    if (!queue.length) {
      if (idx >= sorted.length) break;
      t = sorted[idx].arrival;
      continue;
    }
    const p = queue.shift();
    const exec = Math.min(quantum, rem[p.pid]);
    timeline.push({ pid: p.pid, start: t, end: t + exec });
    t += exec;
    rem[p.pid] -= exec;
    while (idx < sorted.length && sorted[idx].arrival <= t) {
      if (!added.has(sorted[idx].pid)) {
        queue.push(sorted[idx]);
        added.add(sorted[idx].pid);
      }
      idx++;
    }
    if (rem[p.pid] > 0) queue.push(p);
  }
  return timeline;
}

export function priorityScheduling(processes) {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  let t = 0;
  const done = new Set();
  const timeline = [];
  while (done.size < processes.length) {
    const avail = sorted.filter(p => !done.has(p.pid) && p.arrival <= t);
    if (!avail.length) { t++; continue; }
    avail.sort((a, b) => a.priority - b.priority || a.arrival - b.arrival);
    const p = avail[0];
    timeline.push({ pid: p.pid, start: t, end: t + p.burst });
    t += p.burst;
    done.add(p.pid);
  }
  return timeline;
}

// ─── Result Computation ──────────────────────────────────────────────────────

export function computeResults(timeline, processes) {
  const procMap = {};
  timeline.forEach(blk => {
    if (!procMap[blk.pid]) procMap[blk.pid] = { starts: [], ends: [] };
    procMap[blk.pid].starts.push(blk.start);
    procMap[blk.pid].ends.push(blk.end);
  });

  return Object.entries(procMap).map(([pid, r]) => {
    const p = processes.find(x => x.pid === pid);
    const start = Math.min(...r.starts);
    const finish = Math.max(...r.ends);
    const turnaround = finish - p.arrival;
    const waiting = turnaround - p.burst;
    return { pid, arrival: p.arrival, burst: p.burst, priority: p.priority, start, finish, turnaround, waiting };
  }).sort((a, b) => a.pid.localeCompare(b.pid));
}

export function computeMetrics(results, timeline) {
  const n = results.length;
  const avgTurnaround = results.reduce((s, r) => s + r.turnaround, 0) / n;
  const avgWaiting = results.reduce((s, r) => s + r.waiting, 0) / n;
  const totalTime = timeline[timeline.length - 1].end - timeline[0].start;
  const totalBurst = results.reduce((s, r) => s + r.burst, 0);
  const cpuUtil = (totalBurst / totalTime) * 100;
  return { avgTurnaround, avgWaiting, cpuUtil, totalTime };
}
