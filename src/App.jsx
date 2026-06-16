import { useEffect } from 'react'
import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Amenities from './pages/Amenities'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import Rooms from './pages/Rooms'

// Scroll to top on every page transition
function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <Router>
      <ScrollTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/rooms"     element={<Rooms />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/gallery"   element={<Gallery />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="*"          element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}
