import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiFetch from '../api'

export default function Login(){
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    try {
      setError('')
      const res = await apiFetch('/login', {
        method: 'POST',
        body: JSON.stringify({ username: user, password: pass })
      })
      localStorage.setItem('token', res.token)
      nav('/projects')
    } catch (err: any) {
      setError(err.message || 'Error')
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title mb-3">Inicio de sesión</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={submit}>
              <div className="mb-3">
                <label className="form-label">Usuario</label>
                <input className="form-control" value={user} onChange={e=>setUser(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-control" value={pass} onChange={e=>setPass(e.target.value)} required />
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <button className="btn btn-primary">Entrar</button>
                <small className="text-muted">Usuario estático: admin / Pass123</small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
