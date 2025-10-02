import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <div className="p-4 p-md-5 mb-4 rounded text-bg-dark" style={{backgroundImage: 'url(https://picsum.photos/1200/400)', backgroundSize: 'cover'}}>
        <div className="col-md-6 px-0" style={{background:'rgba(0,0,0,0.4)', padding:'1.5rem'}}>
          <h1 className="display-4 fst-italic">Portal de Trabajos</h1>
          <p className="lead my-3">Gestión de proyectos y trabajos para la asignatura de Ingeniería de Sistemas.</p>
          <p className="lead mb-0"><Link to="/projects" className="btn btn-primary">Ver Proyectos</Link></p>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-8">
          <h2>Últimos proyectos</h2>
          <p>Accede a la lista de proyectos, crea, edita y administra entregas.</p>
        </div>
        <div className="col-md-4">
          <h4>Login rápido</h4>
          <p>Usuario estático: <strong>admin</strong> / Contraseña: <strong>Pass123</strong></p>
          <Link to="/login" className="btn btn-outline-secondary btn-sm">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  )
}
