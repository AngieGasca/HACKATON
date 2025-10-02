import { Router, Request, Response } from 'express'
import { Project } from './types'
import { Mutex } from './mutex'

const router = Router()
const mutex = new Mutex()

// in-memory store
let projects: Project[] = [
  { id: 1, title: 'Plataforma escolar', description: 'Desarrollo de plataforma', date: new Date().toISOString(), category: 'Aplicaciones', completed: false },
  { id: 2, title: 'Simulador de red', description: 'Simulación topologías', date: new Date().toISOString(), category: 'Redes', completed: false }
]
let nextId = 3

// helper middleware to check token for protected routes
function requireAuth(req: Request, res: Response, next: any) {
  const auth = (req.headers['authorization'] || '') as string
  if (auth === 'Bearer static-token') return next()
  return res.status(401).json({ error: 'No autorizado' })
}

// GET /projects[?search]
router.get('/', (req: Request, res: Response) => {
  const q = (req.query.search as string) || ''
  if (!q) return res.json(projects)
  const lower = q.toLowerCase()
  return res.json(projects.filter(p=> p.title.toLowerCase().includes(lower) || p.category.toLowerCase().includes(lower)))
})

// GET /projects/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const p = projects.find(x=> x.id === id)
  if (!p) return res.status(404).json({ error: 'No encontrado' })
  return res.json(p)
})

// POST create (protected)
router.post('/', requireAuth, async (req: Request, res: Response) => {
  const unlock = await mutex.lock()
  try {
    const body = req.body as Partial<Project>
    if (!body.title || !body.date) return res.status(400).json({ error: 'Título y fecha obligatorios' })
    const p: Project = {
      id: nextId++,
      title: body.title,
      description: body.description || '',
      date: body.date,
      category: body.category || 'General',
      completed: !!body.completed
    }
    projects.push(p)
    return res.status(201).json(p)
  } catch (err) {
    return res.status(500).json({ error: 'Error interno' })
  } finally {
    unlock()
  }
})

// PUT update (protected)
router.put('/:id', requireAuth, async (req: Request, res: Response) => {
  const unlock = await mutex.lock()
  try {
    const id = Number(req.params.id)
    const idx = projects.findIndex(x=> x.id === id)
    if (idx === -1) return res.status(404).json({ error: 'No encontrado' })
    const body = req.body as Partial<Project>
    const updated = { ...projects[idx], ...body, id }
    projects[idx] = updated
    return res.json(updated)
  } catch (err) {
    return res.status(500).json({ error: 'Error interno' })
  } finally {
    unlock()
  }
})

// DELETE (protected)
router.delete('/:id', requireAuth, async (req: Request, res: Response) => {
  const unlock = await mutex.lock()
  try {
    const id = Number(req.params.id)
    const idx = projects.findIndex(x=> x.id === id)
    if (idx === -1) return res.status(404).json({ error: 'No encontrado' })
    projects.splice(idx, 1)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ error: 'Error interno' })
  } finally {
    unlock()
  }
})

export default router
