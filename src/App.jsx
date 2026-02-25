import React, { useEffect, useState } from 'react'
import './App.css'
import { guardarDato, obtenerDatos } from './db'

export default function App() {
  const [dulces, setDulces] = useState([])
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    obtenerDatos().then((data) => setDulces(data))

    const handleOffline = () => alert('Estás sin conexión')
    const handleOnline = () => alert('Conexión restaurada')

    window.addEventListener('offline', handleOffline)
    window.addEventListener('online', handleOnline)

    return () => {
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('online', handleOnline)
    }
  }, [])

  const agregarDulce = async () => {
    const limpio = nombre.trim()
    const dulce = {
      id: Date.now(),
      titulo: limpio || `Dulce ${dulces.length + 1}`
    }
    await guardarDato(dulce)
    setDulces([...dulces, dulce])
    setNombre('')
  }

  return (
    <div className="layout">
      <header className="encabezado">
        <p className="estado">{navigator.onLine ? 'En línea' : 'Offline'}</p>
        <h1>Dulcería Offline</h1>
        <p className="sub">Guarda tus dulces favoritos incluso sin conexión.</p>
      </header>

      <section className="panel">
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del dulce"
        />
        <button onClick={agregarDulce}>Agregar dulce</button>
      </section>

      <section className="lista">
        <h2>Inventario</h2>
        <ul>
          {dulces.map((d) => (
            <li key={d.id}>{d.titulo}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
