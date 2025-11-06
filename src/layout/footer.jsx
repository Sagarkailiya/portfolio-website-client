import React from 'react'
import { FaChevronDown } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-start p-6 bg-gray-800 text-white space-y-6 md:space-y-0 md:space-x-6">
      
      {/* Section 1 */}
      <div className="w-full md:w-auto">
        {/* Mobile dropdown */}
        <details className="group md:hidden">
          <summary className="cursor-pointer text-2xl font-medium mb-2 flex items-center justify-between">
            View Our Works
            <FaChevronDown className="ml-2 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <ul className="pl-4 space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </details>

        {/* Desktop expanded */}
        <div className="hidden md:block">
          <h2 className="text-2xl font-medium mb-2">View Our Works</h2>
          <ul className="space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Repeat for other sections */}
      {/* Section 2 */}
      <div className="w-full md:w-auto">
        <details className="group md:hidden">
          <summary className="cursor-pointer text-2xl font-medium mb-2 flex items-center justify-between">
            Shop Our Services
            <FaChevronDown className="ml-2 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <ul className="pl-4 space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </details>

        <div className="hidden md:block">
          <h2 className="text-2xl font-medium mb-2">Shop Our Services</h2>
          <ul className="space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Section 3 */}
      <div className="w-full md:w-auto">
        <details className="group md:hidden">
          <summary className="cursor-pointer text-2xl font-medium mb-2 flex items-center justify-between">
            Explore More
            <FaChevronDown className="ml-2 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <ul className="pl-4 space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </details>

        <div className="hidden md:block">
          <h2 className="text-2xl font-medium mb-2">Explore More</h2>
          <ul className="space-y-2">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer