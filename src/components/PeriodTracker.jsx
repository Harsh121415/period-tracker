import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "../PeriodTracker.css";
const PeriodTracker = () => {
  const [lastPeriodDate, setLastPeriodDate] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [height, setHeight] = useState("");
  const [predictions, setPredictions] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!lastPeriodDate) return;

    const startDate = new Date(lastPeriodDate);
    const cycles = [];

    for (let i = 0; i < 6; i++) {
      const nextStart = new Date(startDate);
      nextStart.setDate(startDate.getDate() + cycleLength * i);

      const nextEnd = new Date(nextStart);
      nextEnd.setDate(nextStart.getDate() + periodLength);

      cycles.push({
        cycle: i + 1,
        start: nextStart.toDateString(),
        end: nextEnd.toDateString(),
        length: cycleLength,
      });
    }

    setPredictions(cycles);

    // Reminder before 5 days
    const nextPeriod = new Date(startDate);
    nextPeriod.setDate(startDate.getDate() + cycleLength);
    const reminderDate = new Date(nextPeriod);
    reminderDate.setDate(nextPeriod.getDate() - 5);

    alert(`⏰ Gentle Reminder: Your next period may start around ${nextPeriod.toDateString()}.
We'll remind you 5 days before on ${reminderDate.toDateString()}.`);
  };

  // Pie chart data
  const pieData = [
    { name: "Period Days", value: periodLength },
    { name: "Cycle Gap Days", value: cycleLength - periodLength },
  ];
  const COLORS = ["#FF6B81", "#FFD3D9"];

  return (
    <div className="tracker-container">
      <h1 className="title">🌸 Advanced Period Tracker</h1>

      <div className="card">
        <h2>Track Your Cycle</h2>
        <form onSubmit={handleSubmit}>
          <label>Last Period Date:</label>
          <input
            type="date"
            value={lastPeriodDate}
            onChange={(e) => setLastPeriodDate(e.target.value)}
            required
          />

          <label>Average Cycle Length (days):</label>
          <input
            type="number"
            value={cycleLength}
            onChange={(e) => setCycleLength(Number(e.target.value))}
          />

          <label>Period Length (days):</label>
          <input
            type="number"
            value={periodLength}
            onChange={(e) => setPeriodLength(Number(e.target.value))}
          />

          <label>Height (cm):</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <button type="submit">Calculate</button>
        </form>
      </div>

      {predictions.length > 0 && (
        <div className="results">
          <h2>📊 Your Period Predictions</h2>
          <ul>
            {predictions.map((p) => (
              <li key={p.cycle}>
                <strong>Cycle {p.cycle}:</strong> {p.start} → {p.end}
              </li>
            ))}
          </ul>

          {/* Line Chart */}
          <div className="chart-container">
            <LineChart width={600} height={300} data={predictions}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="cycle" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="length" stroke="#FF6B81" />
            </LineChart>
          </div>

          {/* Pie Chart */}
          <div className="chart-container">
            <PieChart width={400} height={300}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeriodTracker;
