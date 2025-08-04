import React, { useState, useEffect, useMemo } from 'react';
import DashboardHeader from './Dashboard/DashboardHeader';
import HUDStats from './Dashboard/HUDStats';
import AnalysisPanel from './Dashboard/AnalysisPanel';
import RadarSystem from './Dashboard/RadarSystem';
import { formatTime, formatDate } from '../utils/time';
import { initialStats } from '../utils/constants';
import './Dashboard.css';

const Dashboard = ({ delitos }) => {
    const [panelVisible, setPanelVisible] = useState(false);
    const [tiempoReal, setTiempoReal] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTiempoReal(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const estadisticas = useMemo(
        () => delitos.reduce((acc, { estado, tipo }) => {
            acc.total++;
            if (estado === 'Reportado') acc.reportados++;
            else if (estado === 'En investigación') acc.enInvestigacion++;
            else if (estado === 'Resuelto') acc.resueltos++;

            switch (tipo) {
                case 'Robo': acc.robo++; break;
                case 'Extorsión': acc.extorsion++; break;
                case 'Sicariato': acc.sicariato++; break;
                case 'Asesinato': acc.asesinato++; break;
                case 'Secuestro': acc.secuestro++; break;
                case 'Estafa': acc.estafa++; break;
                default: break;
            }
            return acc;
        }, { ...initialStats }),
        [delitos]
    );

    const recientes = useMemo(
        () => [...delitos]
            .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
            .slice(0, 5),
        [delitos]
    );

    const eficiencia = useMemo(
        () => estadisticas.total ? Math.round((estadisticas.resueltos / estadisticas.total) * 100) : 0,
        [estadisticas]
    );

    return (
        <div className="futuristic-dashboard">
            <DashboardHeader
                tiempoReal={tiempoReal}
                formatTime={formatTime}
                formatDate={formatDate}
                panelVisible={panelVisible}
                setPanelVisible={setPanelVisible}
            />

            <HUDStats estadisticas={estadisticas} />

            <AnalysisPanel
                panelVisible={panelVisible}
                setPanelVisible={setPanelVisible}
                recientes={recientes}
                estadisticas={estadisticas}
                eficiencia={eficiencia}
            />

            <RadarSystem />
        </div>
    );
};

export default Dashboard;