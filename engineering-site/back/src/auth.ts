import { Router, Request, Response } from 'express'

const router = Router()

// static single user
const STATIC_USER = { username: 'admin', password: 'Pass123' }
const TOKEN = 'static-token' // in production use JWT / secure tokens

router.post('/login', (req: Request, res: Response) => {
  const { username, password } = req.body
  if (username === STATIC_USER.username && password === STATIC_USER.password) {
    return res.json({ token: TOKEN })
  }
  return res.status(401).json({ error: 'Credenciales inválidas' })
})

export default router
