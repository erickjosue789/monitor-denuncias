import React from 'react';

const AnalysisPanel = ({ panelVisible, setPanelVisible, recientes, estadisticas, eficiencia }) => (
    <aside className={`cyber-panel${panelVisible ? ' active' : ''}`}>
        <div className="panel-header">
            <h2 className="panel-title">ANÁLISIS DEL SISTEMA</h2>
            <button className="panel-close" onClick={() => setPanelVisible(false)}>×</button>
        </div>
        <div className="panel-content">
            <div className="data-section">
                <h3 className="section-title title-glow">EVENTOS RECIENTES</h3>
                <ul className="events-list">
                    {recientes.map((d, i) => (
                        <li key={d.id} className="event-item" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="event-header">
                                <span className={`event-type ${d.severidad.toLowerCase()}`}>{d.tipo}</span>
                                <time className="event-time">
                                    {new Date(d.fecha).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                                </time>
                            </div>
                            <address className="event-location">{d.ubicacion.direccion}</address>
                            <span className={`event-status ${d.estado.toLowerCase().replace(/\s/g, '-')}`}>{d.estado}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="data-section">
                <h3 className="section-title title-glow">MATRIZ DE AMENAZAS</h3>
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
                        <span className="matrix-value">{eficiencia}%</span>
                    </div>
                </div>
            </div>
        </div>
    </aside>
);

export default AnalysisPanel;