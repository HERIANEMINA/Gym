import React from 'react';
import { NavbarMenu } from '../../mockData/data';
import { CiSearch } from "react-icons/ci";
import { FaDumbbell } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartThin } from "react-icons/pi";

const Navbar = () => {
  return (
    <>
    <nav>
      <div className="container">
        {/*logo section*/}
        <div className="text-2xl flex items-center gap-2 font-blod uppercase">
          <FaDumbbell/>
          <p>Coders</p>
          <p className="text-secondary">GYM</p> 
        </div>

        {/*Menu section*/}  
        <div className='hidden md:' {
          constructor(parameters) {
            
          }
        }>
          <ul>
            {
            NavbarMenu.map((item) => {
              return (
                <li key={item.id}>

                  <a href={item.link}>{item.title}</a>
                </li>

              )
            })}

          </ul>
        </div>

        {/*Icons section*/} 

        {/* Mobil Hamburger Menu section*/}

      </div>
    </nav>

      {/* Mobil Hamburger Menu section*/}


    </>
  );
};

export default Navbar
