import { Outlet } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CursorFollower from '../components/CursorFollower'
import ScrollToTop from '../components/ScrollToTop'

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F7F7F3]">
      <CursorFollower />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  )
}

export default MainLayout