import React from 'react'

const Navbar = () => {
  return (
    <nav className='Nav flex bg-black justify-around items-center min-h-15 relative w-full '>
      <div className='text-2xl ml-4'>
        <span className='text-white font-bold'>Pass</span>
        <span className='text-purple-500 font-bold'>&lt;Man&gt;</span>
      </div>
      <button className='flex bg-purple-400 w-25 h-7 mr-4 justify-center items-center font-bold gap-3 rounded-full ring-white ring-1 cursor-pointer hover:bg-purple-600'>
        <img src='icons/github.svg' className='w-6 h-6' alt='heart'/>
        Github
      </button>
    </nav>
  )
}

export default Navbar
