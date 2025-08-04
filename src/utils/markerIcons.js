import L from 'leaflet';

const iconConfig = {
  Alta: { color: '#ff0080', glow: 'rgba(255,0,128,0.8)', symbol: '⚠', animation: 'criticalPulse 1s infinite, shake 2s infinite' },
  Media: { color: '#ffaa00', glow: 'rgba(255,170,0,0.6)', symbol: '!', animation: 'warningPulse 1.5s infinite' },
  Baja: { color: '#00ff80', glow: 'rgba(0,255,128,0.4)', symbol: 'i', animation: 'infoPulse 2s infinite' },
};

export function createFuturisticIcon(severity) {
  const { color, glow, symbol, animation } = iconConfig[severity] || iconConfig.Baja;
  return new L.DivIcon({
    className: 'futuristic-marker',
    html: `
      <div class=\"marker-container\">
        <div class=\"marker-core\" style=\"background:${color};box-shadow:0 0 20px ${glow},0 0 40px ${glow};animation:${animation};\">
          <span class=\"marker-symbol\">${symbol}</span>
        </div>
        <div class=\"marker-ring\" style=\"border-color:${color};animation:ringRotate 4s linear infinite;\"></div>
        <div class=\"marker-pulse\" style=\"background:${glow};animation:markerPulse 2s infinite;\"></div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}