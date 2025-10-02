import express from 'express'
import cors from 'cors'
import auth from './auth'
import projects from './projects'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', auth)
app.use('/api/projects', projects)

// global error handler
app.use((err:any, req:any, res:any, next:any) => {
  console.error(err)
  res.status(500).json({ error: 'Error del servidor' })
})

const port = process.env.PORT ? Number(process.env.PORT) : 3000
app.listen(port, () => {
  console.log('Server running on http://localhost:' + port)
})
