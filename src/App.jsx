import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './components/Navbar.jsx'
import Manager from './components/Manager.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {

  return (
    <>
      <div className='flex flex-col w-full bg-black min-h-screen gap-5'>
        <Navbar />
        <div className='flex-1'>
          <Manager />
        </div>
        <Footer />
      </div>

    </>
  )
}

export default App
