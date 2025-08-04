import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Iconos personalizados futuristas según severidad
const createFuturisticIcon = (severidad) => {
  const config = {
    'Alta': {
      color: '#ff0080',
      glow: 'rgba(255, 0, 128, 0.8)',
      symbol: '⚠',
      animation: 'criticalPulse 1s infinite, shake 2s infinite'
    },
    'Media': {
      color: '#ffaa00',
      glow: 'rgba(255, 170, 0, 0.6)',
      symbol: '!',
      animation: 'warningPulse 1.5s infinite'
    },
    'Baja': {
      color: '#00ff80',
      glow: 'rgba(0, 255, 128, 0.4)',
      symbol: 'i',
      animation: 'infoPulse 2s infinite'
    }
  };

  const { color, glow, symbol, animation } = config[severidad] || config['Baja'];

  return new L.DivIcon({
    className: 'futuristic-marker',
    html: `
      <div class="marker-container">
        <div class="marker-core" style="
          background: ${color};
          box-shadow: 0 0 20px ${glow}, 0 0 40px ${glow};
          animation: ${animation};
        ">
          <span class="marker-symbol">${symbol}</span>
        </div>
        <div class="marker-ring" style="border-color: ${color}; animation: ringRotate 4s linear infinite;"></div>
        <div class="marker-pulse" style="background: ${glow}; animation: markerPulse 2s infinite;"></div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};

// Componente para agregar efectos visuales al mapa
const MapEffects = ({ delitos }) => {
  const map = useMap();

  useEffect(() => {
    // Agregar círculos de influencia para delitos de alta severidad
    const delitosAlta = delitos.filter(d => d.severidad === 'Alta');
    const circles = [];

    delitosAlta.forEach(delito => {
      const circle = L.circle([delito.ubicacion.lat, delito.ubicacion.lng], {
        color: '#ff0080',
        fillColor: '#ff0080',
        fillOpacity: 0.1,
        radius: 300,
        weight: 2,
        opacity: 0.6,
        className: 'danger-zone-cyber'
      }).addTo(map);

      circles.push(circle);
    });

    return () => {
      circles.forEach(circle => map.removeLayer(circle));
    };
  }, [delitos, map]);

  return null;
};

// Componente para controles futuristas
const FuturisticControls = ({ delitos }) => {
  const map = useMap();

  useEffect(() => {
    // Control de información futurista
    const infoControl = L.control({ position: 'bottomleft' });

    infoControl.onAdd = function () {
      const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control cyber-info-panel');

      const categorias = {
        'Robo': delitos.filter(d => d.tipo === 'Robo').length,
        'Extorsión': delitos.filter(d => d.tipo === 'Extorsión').length,
        'Sicariato': delitos.filter(d => d.tipo === 'Sicariato').length,
        'Asesinato': delitos.filter(d => d.tipo === 'Asesinato').length,
        'Secuestro': delitos.filter(d => d.tipo === 'Secuestro').length,
        'Estafa': delitos.filter(d => d.tipo === 'Estafa').length
      };

      div.innerHTML = `
        <div class="cyber-panel-content">
          <div class="panel-header-mini">CATEGORÍAS DE DELITOS</div>
          <div class="category-level robo">
            <span class="category-indicator"></span>
            <span class="category-label">ROBO</span>
            <span class="category-count">${categorias.Robo}</span>
          </div>
          <div class="category-level extorsion">
            <span class="category-indicator"></span>
            <span class="category-label">EXTORSIÓN</span>
            <span class="category-count">${categorias.Extorsión}</span>
          </div>
          <div class="category-level sicariato">
            <span class="category-indicator"></span>
            <span class="category-label">SICARIATO</span>
            <span class="category-count">${categorias.Sicariato}</span>
          </div>
          <div class="category-level asesinato">
            <span class="category-indicator"></span>
            <span class="category-label">ASESINATO</span>
            <span class="category-count">${categorias.Asesinato}</span>
          </div>
          <div class="category-level secuestro">
            <span class="category-indicator"></span>
            <span class="category-label">SECUESTRO</span>
            <span class="category-count">${categorias.Secuestro}</span>
          </div>
          <div class="category-level estafa">
            <span class="category-indicator"></span>
            <span class="category-label">ESTAFA</span>
            <span class="category-count">${categorias.Estafa}</span>
          </div>
        </div>
      `;

      return div;
    };

    infoControl.addTo(map);

    // Control de centrado futurista
    const centerControl = L.control({ position: 'bottomright' });

    centerControl.onAdd = function () {
      const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control cyber-center-control');
      div.innerHTML = `
        <div class="center-button">
          <div class="center-icon">⌖</div>
          <div class="center-label">CENTRAR</div>
        </div>
      `;
      div.title = 'Centrar en área de monitoreo';

      div.onclick = function () {
        map.setView([-2.1337113, -79.8719559], 12);

        // Efecto visual al centrar
        const pulse = L.circle([-2.1337113, -79.8719559], {
          radius: 1000,
          color: '#00ffff',
          fillColor: '#00ffff',
          fillOpacity: 0.2,
          weight: 3,
          className: 'center-pulse'
        }).addTo(map);

        setTimeout(() => {
          map.removeLayer(pulse);
        }, 2000);
      };

      return div;
    };

    centerControl.addTo(map);

    return () => {
      map.removeControl(infoControl);
      map.removeControl(centerControl);
    };
  }, [map, delitos]);

  return null;
};

const Mapa = ({ delitos, setDelitos }) => {
  const center = [-2.1337113, -79.8719559]; // Centro entre Guayaquil y Samborondón

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative' }}>
      <MapContainer
        center={center}
        zoom={11}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <ZoomControl position="topright" />
        <FuturisticControls delitos={delitos} />
        <MapEffects delitos={delitos} />

        {delitos.map((delito) => (
          <Marker
            key={delito.id}
            position={[delito.ubicacion.lat, delito.ubicacion.lng]}
            icon={createFuturisticIcon(delito.severidad)}
          >
            <Popup className="cyber-popup">
              <div className="cyber-popup-content">
                <div className="popup-header">
                  <div className="popup-title">{delito.tipo.toUpperCase()}</div>
                </div>

                <div className="popup-body">
                  <div className="info-row">
                    <span className="info-label">DESCRIPCIÓN:</span>
                    <span className="info-value">{delito.descripcion}</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">UBICACIÓN:</span>
                    <span className="info-value">{delito.ubicacion.direccion}</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">FECHA Y HORA:</span>
                    <span className="info-value">
                      {new Date(delito.fecha).toLocaleString('es-ES')}
                    </span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">ESTADO:</span>
                    <span className={`status-value ${delito.estado.toLowerCase().replace(' ', '-')}`}>
                      {delito.estado.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="popup-footer">
                  <div className="event-id">ID EVENTO: {String(delito.id).padStart(4, '0')}</div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <style jsx>{`
        .futuristic-marker .marker-container {
          position: relative;
          width: 30px;
          height: 30px;
        }
        
        .marker-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 10px;
          z-index: 3;
        }
        
        .marker-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 24px;
          height: 24px;
          border: 1px solid;
          border-radius: 50%;
          z-index: 2;
        }
        
        .marker-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          z-index: 1;
        }
        
        @keyframes criticalPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.2); }
        }
        
        @keyframes warningPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes infoPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translate(-50%, -50%) translateX(0); }
          25% { transform: translate(-50%, -50%) translateX(-1px); }
          75% { transform: translate(-50%, -50%) translateX(1px); }
        }
        
        @keyframes ringRotate {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes markerPulse {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
          50% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.5); }
        }
        
        .danger-zone-cyber {
          animation: dangerZonePulse 3s infinite ease-in-out;
        }
        
        @keyframes dangerZonePulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        .center-pulse {
          animation: centerPulseEffect 2s ease-out;
        }
        
        @keyframes centerPulseEffect {
          0% { opacity: 0.8; transform: scale(0); }
          100% { opacity: 0; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Mapa;