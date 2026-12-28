import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Business from './pages/Business'
import Contact from './pages/Contact'
import HoneyBee from './pages/HoneyBee'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<Business />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/honey-bee" element={<HoneyBee />} />
      </Route>
    </Routes>
  )
}

export default App