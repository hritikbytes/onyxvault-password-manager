import React from 'react';
import { Shield } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className='fixed top-0 left-0 right-0 z-50 glass px-6 py-4'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <div className='flex items-center gap-2 cursor-pointer group'>
          <div className='p-2 rounded-lg bg-linear-to-tr from-violet-600 to-blue-500 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300'>
            <Shield className='w-6 h-6 text-white' />
          </div>
          <div className='flex flex-col'>
            <span className='font-bold text-xl tracking-tight leading-none bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400'>
              OnyxVault
            </span>
            <span className='text-[10px] text-gray-500 tracking-widest font-medium'>SECURE STORAGE</span>
          </div>
        </div>

        <div className='flex items-center gap-4'>
          <a href="#" className='text-sm text-gray-400 hover:text-white transition-colors duration-200'>Github</a>
          <button className='bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200'>
            v1.0
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar