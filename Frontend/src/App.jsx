import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import CreateNote from './Pages/CreateNote'

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <Navbar />
      <main className="flex-1 p-4 container mx-auto">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create-note' element={<CreateNote />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
