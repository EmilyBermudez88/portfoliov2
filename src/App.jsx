import { StrictMode } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import ProjectPage from './pages/ProjectPage';
import AboutPage from './pages/AboutPage';
import './style/base.scss'

function App() {
  return (
    <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route path="/projects" element={<ProjectPage />}/>
          <Route path="/about" element={<AboutPage />}/>
        </Routes>
      </BrowserRouter>
    </StrictMode>
  )
}

export default App

