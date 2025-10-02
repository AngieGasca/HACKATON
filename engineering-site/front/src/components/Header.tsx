import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <Link className="navbar-brand" to="/">Ingeniería - Trabajos</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/projects">Proyectos</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">Profundización</Link></li>
            </ul>
            <ul className="navbar-nav ms-auto">
              {token ? (
                <>
                  <li className="nav-item"><Link className="nav-link" to="/projects/new">Crear</Link></li>
                  <li className="nav-item"><button className="btn btn-outline-light btn-sm" onClick={logout}>Cerrar sesión</button></li>
                </>
              ) : (
                <li className="nav-item"><Link className="btn btn-outline-light btn-sm" to="/login">Iniciar sesión</Link></li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
