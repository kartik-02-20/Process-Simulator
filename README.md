# CPU Process Scheduler Simulator

A React-based interactive simulator for visualizing CPU scheduling algorithms.

## Features

- **4 Scheduling Algorithms:**
  - FCFS (First Come First Served)
  - SJF (Shortest Job First)
  - Round Robin (configurable time quantum)
  - Priority Scheduling (lower number = higher priority)

- **Interactive Process Table** — add, edit, remove processes
- **Color-coded Gantt Chart** — visual timeline with time axis
- **Metrics Dashboard** — avg turnaround, avg waiting, CPU utilization, total time
- **Results Table** — per-process breakdown
- **Formula Reference** — key OS scheduling formulas

## How to Run

### Prerequisites
- Node.js (v14 or above) — download from https://nodejs.org
- npm (comes with Node.js)

### Steps

```bash
# 1. Navigate into the project folder
cd cpu-scheduler

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open automatically at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

## Project Structure

```
cpu-scheduler/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── index.js            # React entry point
│   ├── index.css           # Global styles
│   ├── App.jsx             # Main application component
│   ├── GanttChart.jsx      # Gantt chart visualization
│   ├── ProcessTable.jsx    # Editable process input table
│   ├── ResultsTable.jsx    # Results display table
│   └── algorithms.js       # All scheduling algorithm logic
└── package.json
```

## How to Use

1. Select a scheduling algorithm from the dropdown
2. For Round Robin, set the time quantum
3. Add/edit processes in the process table (arrival time, burst time, priority)
4. Click **Run Simulation**
5. View the Gantt chart, metrics, and per-process results
6. Try different algorithms on the same process set to compare behavior

## Algorithms Explained

| Algorithm | Description |
|-----------|-------------|
| FCFS | Non-preemptive. Processes run in arrival order. |
| SJF | Non-preemptive. Shortest burst time runs next from ready queue. |
| Round Robin | Each process gets `quantum` ms in turn. Fair time-sharing. |
| Priority | Non-preemptive. Lower priority number = runs first. |
