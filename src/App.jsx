import React, { useState, useEffect } from 'react'
import Mapa from './components/Mapa'
import Dashboard from './components/Dashboard'
import delitosData from './data/delitos.json'
import './App.css'

function App() {
  const [delitos, setDelitos] = useState([])

  useEffect(() => {
    // Cargar datos iniciales
    setDelitos(delitosData)
  }, [])

  return (
    <div className="app dark-theme">
      <div className="cyberpunk-grid">
        <div className="grid-line horizontal" style={{top: '20%'}}></div>
        <div className="grid-line horizontal" style={{top: '40%'}}></div>
        <div className="grid-line horizontal" style={{top: '60%'}}></div>
        <div className="grid-line horizontal" style={{top: '80%'}}></div>
        <div className="grid-line vertical" style={{left: '20%'}}></div>
        <div className="grid-line vertical" style={{left: '40%'}}></div>
        <div className="grid-line vertical" style={{left: '60%'}}></div>
        <div className="grid-line vertical" style={{left: '80%'}}></div>
      </div>
      
      <div className="map-view">
        <Mapa delitos={delitos} setDelitos={setDelitos} />
        <Dashboard delitos={delitos} />
      </div>
    </div>
  )
}

export default App