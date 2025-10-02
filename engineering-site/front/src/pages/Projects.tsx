import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import apiFetch from '../api'
import { Project } from '../types'

export default function Projects(){
  const [projects, setProjects] = useState<Project[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  async function load(){
    try {
      setError('')
      const q = search ? ('?search=' + encodeURIComponent(search)) : ''
      const data = await apiFetch('/projects' + q)
      setProjects(data)
    } catch (err:any) {
      setError(err.message)
    }
  }
  useEffect(()=>{ load() }, [])

  async function remove(id:number){
    if(!confirm('Eliminar proyecto?')) return
    try {
      await apiFetch('/projects/' + id, { method: 'DELETE' })
      setProjects(prev=>prev.filter(p=>p.id!==id))
    } catch (err:any) {
      setError(err.message)
    }
  }
  async function toggleComplete(p:Project){
    try {
      const updated = await apiFetch('/projects/' + p.id, { method: 'PUT', body: JSON.stringify({ ...p, completed: !p.completed })})
      setProjects(prev=>prev.map(x=> x.id===p.id ? updated : x))
    } catch (err:any) {
      setError(err.message)
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Proyectos</h3>
        <div>
          <Link to="/projects/new" className="btn btn-success me-2">Nuevo proyecto</Link>
          <button className="btn btn-outline-secondary" onClick={load}>Refrescar</button>
        </div>
      </div>
      <div className="mb-3">
        <input className="form-control" placeholder="Buscar por título o categoría..." value={search} onChange={e=>setSearch(e.target.value)} />
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        {projects.length===0 && <div className="text-muted">No hay proyectos (o realiza una búsqueda)</div>}
        {projects.map(p=>(
          <div className="col-md-4 mb-3" key={p.id}>
            <div className={"card h-100 " + (p.completed ? 'card-completed' : '')}>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">{p.description}</p>
                <p className="mb-1"><small>Fecha: {new Date(p.date).toLocaleDateString()}</small></p>
                <p className="mb-1"><small>Categoria: {p.category}</small></p>
                <div className="mt-auto d-flex justify-content-between">
                  <div>
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={()=>toggleComplete(p)}>
                      {p.completed ? 'Reabrir' : 'Marcar completado'}
                    </button>
                    <Link to={`/projects/new?id=${p.id}`} className="btn btn-sm btn-outline-secondary me-2">Editar</Link>
                  </div>
                  <button className="btn btn-sm btn-danger" onClick={()=>remove(p.id)}>Eliminar</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
