import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Growth from './pages/Growth'
import Classics from './pages/Classics'
import Guide from './pages/Guide'
import Buddy from './pages/Buddy'
import Tools from './pages/Tools'
import Skills from './pages/Skills'
import Experts from './pages/Experts'
import Appstory from './pages/Appstory'
import Workshops from './pages/Workshops'
import Workshop1 from './pages/Workshop1'
import Workshop2 from './pages/Workshop2'
import Workshop3 from './pages/Workshop3'
import Workshop4 from './pages/Workshop4'
import Workshop5 from './pages/Workshop5'
import Workshop6 from './pages/Workshop6'
import Workshop7 from './pages/Workshop7'
import Workshop8 from './pages/Workshop8'
import Workshop9 from './pages/Workshop9'
import Coai from './pages/Coai'
import About from './pages/About'

function App() {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/classics" element={<Classics />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/buddy" element={<Buddy />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experts" element={<Experts />} />
          <Route path="/appstory" element={<Appstory />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/workshop1" element={<Workshop1 />} />
          <Route path="/workshop2" element={<Workshop2 />} />
          <Route path="/workshop3" element={<Workshop3 />} />
          <Route path="/workshop4" element={<Workshop4 />} />
          <Route path="/workshop5" element={<Workshop5 />} />
          <Route path="/workshop6" element={<Workshop6 />} />
          <Route path="/workshop7" element={<Workshop7 />} />
          <Route path="/workshop8" element={<Workshop8 />} />
          <Route path="/workshop9" element={<Workshop9 />} />
          <Route path="/coai" element={<Coai />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
