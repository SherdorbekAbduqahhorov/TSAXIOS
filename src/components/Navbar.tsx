import React from 'react'
import DarkLightButton from './DarkLightButton';
//icons
import { GiJewelCrown } from "react-icons/gi";
import { GiSharpCrown } from "react-icons/gi";
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className='py-[20px] bg-[var(--back-grey)] fixed top-0 left-0 w-full bg-[var(--back-grey)] dark:bg-[var(--back-grey)] 
                      shadow-md z-50'>
        <div className='newcontainer flex justify-between items-center'>
        <GiSharpCrown className='w-[30px] h-[30px]' />
       <div className="flex gap-[45px]">
  <Link
    to="/"
    className="transition-transform duration-300 hover:scale-110 text-[18px] font-medium"
  >
    Home
  </Link>
  <Link
    to="/about"
    className="transition-transform duration-300 hover:scale-110 text-[18px] font-medium"
  >
    About
  </Link>
  <Link
    to="/contact"
    className="transition-transform duration-300 hover:scale-110 text-[18px] font-medium"
  >
    Contact
  </Link>
</div>
       <DarkLightButton/>
        </div>
    </nav>
  )
}

export default Navbar