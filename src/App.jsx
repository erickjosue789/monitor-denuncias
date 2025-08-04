import React, { useState } from 'react'
import Mapa from './components/Mapa'
import Dashboard from './components/Dashboard'
import delitosData from './data/delitos.json'
import './App.css'

const gridPositions = [20, 40, 60, 80]

function CyberpunkGrid() {
  return (
    <div className="cyberpunk-grid">
      {gridPositions.map(pos => (
        <div
          key={`h-${pos}`}
          className="grid-line horizontal"
          style={{ top: `${pos}%` }}
        />
      ))}
      {gridPositions.map(pos => (
        <div
          key={`v-${pos}`}
          className="grid-line vertical"
          style={{ left: `${pos}%` }}
        />
      ))}
    </div>
  )
}

function App() {
  const [delitos, setDelitos] = useState(delitosData)

  return (
    <div className="app dark-theme">
      <CyberpunkGrid />
      <div className="map-view">
        <Mapa delitos={delitos} setDelitos={setDelitos} />
        <Dashboard delitos={delitos} />
      </div>
    </div>
  )
}

export default App
