
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import Practice from './Practice.jsx'
import Home from './Home.jsx'
import About from './About.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
        <Route  path="/"  element={<Practice />} /> 
        <Route  path="/Home"  element={<Home />} /> 
        <Route  path="/About"  element={<About />} /> 
    </Routes>
  </BrowserRouter>
)


