import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }
  return (
    <div className=' flex justify-between px-4 py-2 bg-amber-300'>
      <div className='container mx-auto'>
        <h1 className='text-2xl font-bold'>My Portfolio</h1>
      </div>
      <div>
        <ul className={`hidden md:flex space-x-4 ${isOpen ? 'block' : 'hidden'}`}>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className='md:hidden' >
          <button onClick={toggleMenu} className='text-2xl'> 
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      <div
  className={`md:hidden fixed top-0 right-0 h-full w-2/3 bg-white/70 backdrop-blur-lg shadow-lg z-50 p-6 transition-transform duration-500 ${
    isOpen ? 'translate-x-0' : 'translate-x-full'
  }`}
>
  <button onClick={toggleMenu} className="absolute top-4 right-4 text-2xl">
    <FaTimes />
  </button>
  <ul className="flex flex-col space-y-6 mt-10 font-medium scroll-smooth">
    <li><a href="#about" onClick={toggleMenu}>About</a></li>
    <li><a href="#projects" onClick={toggleMenu}>Projects</a></li>
    <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
  </ul>
</div>
    </div>
  )
}

export default Navbar;