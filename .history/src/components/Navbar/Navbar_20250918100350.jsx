import React from 'react';
import { NavbarMenu } from '../../mockData/data';
import { CiSearch } from "react-icons/ci";
import { FaDumbbell } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartThin } from "react-icons/pi";
import { DiResponsive } from 'react-icons/di';
import ResponsiveMenu from './ResponsiveMenu';

const Navbar = () => {
    const [open, setOpen] = React.useState (false);
  return (
    <>
    <nav>
      <div className="container flex justify-around items-center py-4 text-primary">
        {/*logo section*/}
        <div className="text-2xl flex items-center gap-2 font-blod uppercase">
          <FaDumbbell/>
          <p>Coders</p>
          <p className="text-[#ff8901]">GYM</p> 
        </div>

        {/*Menu section*/}  
        <div className='hidden md:block'>
          <ul className='flex items-center gap-6 text-gray-600'>
            {
            NavbarMenu.map((item) => {
              return (
                <li key={item.id} >

                  <a href={item.link} className='inline-block py-1 px-3 hover:text-primary font-semibold'>{item.title}</a>
                </li>

              )
            })}

          </ul>
        </div>

        {/*Icons section*/} 
        <div>
        <button className="text-2xl hover:bg-[#ff8901] hover:text-white rounded-full p-2 duration-200">
          <CiSearch className="" />
        </button>
        <button className="text-2xl hover:bg-[#ff8901] hover:text-white rounded-full p-2 duration-200">
          <PiShoppingCartThin className="" />
        </button>
          <button className='hover:bg-[#fb923c] text-[#ff8901] font-semibold hover:text-white rounded-md border-2 border-[#ff8901] px-6 py-2 duration-200 hiden md-block'>Login</button>
        </div>
        {/* Mobil Hamburger Menu section*/}
        <div className="md:hidden" onClick={() => setOpen(!open)}>
            <MdMenu className="text-4xl" />
          </div>

      </div>
    </nav>

      {/* Mobil Hamburger Menu section*/}

      <ResponsiveMenu open = {open} />


    </>
  );
};

export default Navbar
