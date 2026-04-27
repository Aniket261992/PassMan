import React from 'react'

const Footer = () => {
  return (
    <div className='text-black py-1 text-center bg-slate-800 flex justify-center'>
      <div className='text-2xl flex'>
        <span className='text-white font-bold'>Pass</span>
        <span className='text-purple-500 font-bold'>&lt;Man&gt;</span>
        <span className='flex justify-center items-center gap-2'>Created with <img src='icons/heart.png' className=' w-5 h-5 mt-1' alt='heart'/> by Aniket</span>
      </div>
    </div>
  )
}

export default Footer
