import React from 'react';

const DashboardHeader = ({ tiempoReal, formatTime, formatDate, panelVisible, setPanelVisible }) => (
  <header className="cyber-header">
    {/* Logo & Title */}
    <div className="header-left">
      <div className="system-logo">
        <div className="logo-core" />
        <div className="logo-rings">
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="ring ring-3" />
        </div>
      </div>
      <div className="system-info">
        <h1 className="system-title">MONITOR DE DELITOS</h1>
        <div className="system-subtitle">GUAYAQUIL • SECTOR SAMBORONDÓN</div>
      </div>
    </div>

    {/* Time & Toggle */}
    <div className="header-right">
      <div className="time-display">
        <div className="time-label">HORA DEL SISTEMA</div>
        <div className="time-value">{formatTime(tiempoReal)}</div>
        <div className="date-value">{formatDate(tiempoReal)}</div>
      </div>
      <button
        className="menu-toggle-cyber"
        onClick={() => setPanelVisible(v => !v)}
        aria-label="Toggle panel"
      >
        <div className="toggle-lines">
          <span />
          <span />
          <span />
        </div>
      </button>
    </div>
  </header>
);

export default DashboardHeader;
