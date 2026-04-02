import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import Research from './pages/Research'
import Studio from './pages/Studio'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:slug" element={<ProjectDetail />} />
        <Route path="/research" element={<Research />} />
        <Route path="/studio" element={<Studio />} />
      </Routes>
    </BrowserRouter>
  )
}
