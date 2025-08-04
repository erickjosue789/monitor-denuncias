import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = ({ delitos }) => {
  const [estadisticas, setEstadisticas] = useState({
    total: 0,
    reportados: 0,
    enInvestigacion: 0,
    resueltos: 0,
    robo: 0,
    extorsion: 0,
    sicariato: 0,
    asesinato: 0,
    secuestro: 0,
    estafa: 0
  });

  const [delitosRecientes, setDelitosRecientes] = useState([]);
  const [panelVisible, setPanelVisible] = useState(false);
  const [tiempoReal, setTiempoReal] = useState(new Date());

  useEffect(() => {
    // Actualizar reloj en tiempo real
    const timer = setInterval(() => {
      setTiempoReal(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Calcular estadísticas
    const stats = delitos.reduce((acc, delito) => {
      acc.total++;
      
      // Por estado
      if (delito.estado === 'Reportado') acc.reportados++;
      else if (delito.estado === 'En investigación') acc.enInvestigacion++;
      else if (delito.estado === 'Resuelto') acc.resueltos++;
      
      // Por tipo de delito
      if (delito.tipo === 'Robo') acc.robo++;
      else if (delito.tipo === 'Extorsión') acc.extorsion++;
      else if (delito.tipo === 'Sicariato') acc.sicariato++;
      else if (delito.tipo === 'Asesinato') acc.asesinato++;
      else if (delito.tipo === 'Secuestro') acc.secuestro++;
      else if (delito.tipo === 'Estafa') acc.estafa++;
      
      return acc;
    }, {
      total: 0,
      reportados: 0,
      enInvestigacion: 0,
      resueltos: 0,
      robo: 0,
      extorsion: 0,
      sicariato: 0,
      asesinato: 0,
      secuestro: 0,
      estafa: 0
    });

    setEstadisticas(stats);

    // Obtener los 5 delitos más recientes
    const recientes = [...delitos]
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
      .slice(0, 5);
    
    setDelitosRecientes(recientes);
  }, [delitos]);

  return (
    <div className="futuristic-dashboard">
      {/* Header futurista */}
      <div className="cyber-header">
        <div className="header-left">
          <div className="system-logo">
            <div className="logo-core"></div>
            <div className="logo-rings">
              <div className="ring ring-1"></div>
              <div className="ring ring-2"></div>
              <div className="ring ring-3"></div>
            </div>
          </div>
          <div className="system-info">
            <h1 className="system-title">MONITOR DE DELITOS</h1>
            <div className="system-subtitle">GUAYAQUIL • SECTOR SAMBORONDÓN</div>
          </div>
        </div>
        
        <div className="header-right">
          <div className="time-display">
            <div className="time-label">HORA DEL SISTEMA</div>
            <div className="time-value">
              {tiempoReal.toLocaleTimeString('es-ES', { 
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </div>
            <div className="date-value">
              {tiempoReal.toLocaleDateString('es-ES', { 
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
              })}
            </div>
          </div>
          
          <button 
            className="menu-toggle-cyber"
            onClick={() => setPanelVisible(!panelVisible)}
          >
            <div className="toggle-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>

      {/* HUD Stats */}
            {/* HUD Stats */}
      <div className="hud-stats">

        <div className="stat-module total">
          <div className="module-header">
            <div className="status-indicator total"></div>
            <span>EVENTOS TOTALES</span>
          </div>
          <div className="stat-value">{estadisticas.total}</div>
          <div className="stat-secondary">
            <div className="secondary-stat">ACTIVOS: {estadisticas.reportados}</div>
            <div className="secondary-stat">RESUELTOS: {estadisticas.resueltos}</div>
          </div>
        </div>
      </div>

      {/* Panel lateral cyberpunk */}
      <div className={`cyber-panel ${panelVisible ? 'active' : ''}`}>
        <div className="panel-header">
          <div className="panel-title">ANÁLISIS DEL SISTEMA</div>
          <div className="panel-close" onClick={() => setPanelVisible(false)}>×</div>
        </div>

        <div className="panel-content">
          <div className="data-section">
            <h3 className="section-title">
              <span className="title-glow">EVENTOS RECIENTES</span>
            </h3>
            <div className="events-list">
              {delitosRecientes.map((delito, index) => (
                <div key={delito.id} className="event-item" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="event-header">
                    <div className={`event-type ${delito.severidad.toLowerCase()}`}>
                      {delito.tipo.toUpperCase()}
                    </div>
                    <div className="event-time">
                      {new Date(delito.fecha).toLocaleTimeString('es-ES', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                  <div className="event-location">{delito.ubicacion.direccion}</div>
                  <div className={`event-status ${delito.estado.toLowerCase().replace(' ', '-')}`}>
                    {delito.estado.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="data-section">
            <h3 className="section-title">
              <span className="title-glow">MATRIZ DE AMENAZAS</span>
            </h3>
            <div className="threat-matrix">
              <div className="matrix-row">
                <span>ASESINATOS REPORTADOS</span>
                <span className="matrix-value">{estadisticas.asesinato}</span>
              </div>
              <div className="matrix-row">
                <span>SECUESTROS ACTIVOS</span>
                <span className="matrix-value">{estadisticas.secuestro}</span>
              </div>
              <div className="matrix-row">
                <span>CASOS DE EXTORSIÓN</span>
                <span className="matrix-value">{estadisticas.extorsion}</span>
              </div>
              <div className="matrix-row">
                <span>EFICIENCIA</span>
                <span className="matrix-value">
                  {Math.round((estadisticas.resueltos / estadisticas.total) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sistema de ondas de radar - Pantalla completa */}
      <div className="radar-system">
        <div className="radar-sweep"></div>
        <div className="scan-waves">
          <div className="scan-wave"></div>
          <div className="scan-wave"></div>
          <div className="scan-wave"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
