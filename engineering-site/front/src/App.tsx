import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Projects from './pages/Projects'
import CreateProject from './pages/CreateProject'
import About from './pages/About'

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to='/login' replace />
  return children
}

export default function App() {
  return (
    <>
      <Header />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/projects" element={<PrivateRoute><Projects /></PrivateRoute>} />
          <Route path="/projects/new" element={<PrivateRoute><CreateProject /></PrivateRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h3>Página no encontrada</h3>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
