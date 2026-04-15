import { useState } from "react";
import calendarData from "../data/calendarData";

const CalendarPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [filterCat, setFilterCat] = useState("All");

  const { months, tasks, categoryColors, actionColors } = calendarData;

  const getMonthTasks = (monthKey) => {
    return tasks
      .filter((t) => filterCat === "All" || t.category === filterCat)
      .map((t) => {
        const actions = [];
        if (t.sow.includes(monthKey)) actions.push("sow");
        if (t.transplant.includes(monthKey)) actions.push("transplant");
        if (t.harvest.includes(monthKey)) actions.push("harvest");
        return actions.length > 0 ? { ...t, actions } : null;
      })
      .filter(Boolean);
  };

  const getMonthActivity = (monthKey) => {
    let count = 0;
    tasks.forEach((t) => {
      if (t.sow.includes(monthKey)) count++;
      if (t.transplant.includes(monthKey)) count++;
      if (t.harvest.includes(monthKey)) count++;
    });
    return count;
  };

  const currentMonthKey = months[new Date().getMonth()].key;

  return (
    <div style={{ padding: "1.5rem 0 3rem" }}>
      <div className="calendar-hero">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <i className="fas fa-calendar-alt" style={{ fontSize: "2.5rem", color: "rgba(255,255,255,0.9)" }}></i>
            <div>
              <h1>Planting Calendar</h1>
              <p>Know exactly when to sow, transplant, and harvest every plant</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", marginBottom: "2rem", alignItems: "center" }}>
        <span style={{ fontWeight: 600, color: "#2b5e3b", fontSize: "0.85rem" }}>Filter:</span>
        {["All", "Herbs", "Flowers", "Vegetables", "Fruits"].map((cat) => (
          <button key={cat} className={`farming-tab${filterCat === cat ? " active" : ""}`} onClick={() => setFilterCat(cat)}>
            {cat === "All" ? "🌿" : cat === "Herbs" ? "🌱" : cat === "Flowers" ? "🌸" : cat === "Vegetables" ? "🥕" : "🍓"} {cat}
          </button>
        ))}
      </div>

      <div className="legend-row">
        {Object.entries(actionColors).map(([key, val]) => (
          <div key={key} className="legend-chip" style={{ background: val.bg, color: val.color }}>
            {val.icon} {val.label}
          </div>
        ))}
      </div>

      <div className="calendar-months-grid">
        {months.map((month) => {
          const activity = getMonthActivity(month.key);
          const isNow = month.key === currentMonthKey;
          const isSelected = selectedMonth === month.key;
          const monthTasks = getMonthTasks(month.key);

          return (
            <div key={month.key}
              className={`calendar-month-card${isNow ? " current" : ""}${isSelected ? " selected" : ""}`}
              onClick={() => setSelectedMonth(isSelected ? null : month.key)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <span style={{ fontWeight: 700, fontSize: "1.1rem", color: isNow ? "#2b5e3b" : "#1e2f23" }}>{month.shortName}</span>
                {isNow && <span className="calendar-now-badge">Now</span>}
              </div>
              <div style={{ display: "flex", gap: "0.3rem", marginBottom: "0.5rem" }}>
                {activity > 0 && [...Array(Math.min(activity, 5))].map((_, i) => (
                  <div key={i} style={{ width: "6px", height: "6px", borderRadius: "50%", background: i < 2 ? "#4caf50" : i < 4 ? "#ff9800" : "#9c27b0" }}></div>
                ))}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#6b8c5c" }}>{activity} tasks</div>

              {isSelected && monthTasks.length > 0 && (
                <div className="calendar-month-detail">
                  {monthTasks.map((task, i) => (
                    <div key={i} className="calendar-task-row">
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span className="calendar-cat-dot" style={{ background: categoryColors[task.category]?.accent || "#6b8c5c" }}></span>
                        <span style={{ fontWeight: 600, fontSize: "0.82rem", color: "#1e2f23" }}>{task.plant}</span>
                      </div>
                      <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
                        {task.actions.map((a) => (
                          <span key={a} className="calendar-action-chip" style={{ background: actionColors[a].bg, color: actionColors[a].color }}>
                            {actionColors[a].icon} {actionColors[a].label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="calendar-full-table">
        <h3 style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
          <i className="fas fa-table" style={{ color: "#2b5e3b" }}></i>
          <span style={{ fontWeight: 700, color: "#1e2f23" }}>Full Planting Schedule</span>
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table className="planting-table">
            <thead>
              <tr>
                <th>Plant</th>
                {months.map((m) => <th key={m.key} className={m.key === currentMonthKey ? "current-col" : ""}>{m.shortName}</th>)}
              </tr>
            </thead>
            <tbody>
              {tasks.filter((t) => filterCat === "All" || t.category === filterCat).map((task) => (
                <tr key={task.plant}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      <span className="calendar-cat-dot" style={{ background: categoryColors[task.category]?.accent || "#6b8c5c" }}></span>
                      <span style={{ fontWeight: 600, fontSize: "0.8rem" }}>{task.plant}</span>
                    </div>
                  </td>
                  {months.map((m) => {
                    const isSow = task.sow.includes(m.key);
                    const isTrans = task.transplant.includes(m.key);
                    const isHarvest = task.harvest.includes(m.key);
                    return (
                      <td key={m.key} className={m.key === currentMonthKey ? "current-col" : ""}>
                        <div style={{ display: "flex", gap: "2px", justifyContent: "center" }}>
                          {isSow && <span title="Sow" style={{ color: "#4caf50", fontSize: "0.75rem" }}>🌱</span>}
                          {isTrans && <span title="Transplant" style={{ color: "#2196f3", fontSize: "0.75rem" }}>🪴</span>}
                          {isHarvest && <span title="Harvest" style={{ color: "#ff9800", fontSize: "0.75rem" }}>🌾</span>}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
