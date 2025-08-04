import React from 'react';

const HUDStats = ({ estadisticas }) => (
    <section className="hud-stats">
        <div className="stat-module total">
            <div className="module-header">
                <div className="status-indicator total" />
                <span>EVENTOS TOTALES</span>
            </div>
            <div className="stat-value">{estadisticas.total}</div>
            <div className="stat-secondary">
                <div className="secondary-stat">ACTIVOS: {estadisticas.reportados}</div>
                <div className="secondary-stat">RESUELTOS: {estadisticas.resueltos}</div>
            </div>
        </div>
    </section>
);

export default HUDStats;
