import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import apiFetch from '../api'
import { Project } from '../types'

const categories = ['Aplicaciones', 'Redes', 'Bases de datos', 'IA', 'Seguridad']

export default function CreateProject(){
  const [params] = useSearchParams()
  const idParam = params.get('id')
  const [form, setForm] = useState<Partial<Project>>({ title:'', description:'', date: new Date().toISOString().slice(0,10), category: categories[0], completed:false })
  const [error, setError] = useState('')
  const nav = useNavigate()

  useEffect(()=>{
    if(idParam){
      // load existing
      apiFetch('/projects/' + idParam).then((p:Project)=> setForm(p)).catch((e:any)=> setError(e.message))
    }
  }, [idParam])

  async function submit(e:React.FormEvent){
    e.preventDefault()
    try {
      setError('')
      if(!form.title || !form.date) throw new Error('Título y fecha son obligatorios')
      if(form.id) {
        const updated = await apiFetch('/projects/' + form.id, { method: 'PUT', body: JSON.stringify(form) })
        console.log(updated)
      } else {
        const created = await apiFetch('/projects', { method: 'POST', body: JSON.stringify(form) })
        console.log(created)
      }
      nav('/projects')
    } catch (err:any) {
      setError(err.message)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card">
          <div className="card-body">
            <h4>{form.id ? 'Editar proyecto' : 'Crear proyecto'}</h4>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={submit}>
              <div className="mb-3">
                <label className="form-label">Título</label>
                <input className="form-control" value={form.title || ''} onChange={e=> setForm({...form, title: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea className="form-control" value={form.description || ''} onChange={e=> setForm({...form, description: e.target.value})} />
              </div>
              <div className="mb-3">
                <label className="form-label">Fecha de entrega</label>
                <input type="date" className="form-control" value={form.date ? form.date.slice(0,10) : ''} onChange={e=> setForm({...form, date: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Categoría</label>
                <select className="form-select" value={form.category} onChange={e=> setForm({...form, category: e.target.value})}>
                  {categories.map(c=> <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="d-flex justify-content-between">
                <button className="btn btn-primary">Guardar</button>
                <button type="button" className="btn btn-secondary" onClick={()=>nav('/projects')}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
