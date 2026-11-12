import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Home from './pages/home'
import Sabores from './pages/sabores'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sabores" element={<Sabores />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App