
import React from 'react';
import { FaUserCog, FaUserPlus } from 'react-icons/fa';
import { FiLogIn } from 'react-icons/fi';
import { IoMdAddCircle } from 'react-icons/io';
import { IoHome, IoLogInOutline } from 'react-icons/io5';
import { MdCalendarMonth, MdHomeRepairService } from 'react-icons/md';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const links=<>
    <div className='flex flex-col lg:flex-row gap-2 lg:gap-5'>
         <NavLink className={({isActive}) => isActive?'text-blue-600 border-b-2 border-blue-600 font-medium text-[16px] mr-6 ':'font-medium  text-[16px] mr-6 hover:text-blue-600'} to='/'>
     <div className='flex gap-1 justify-center items-center'>
        <IoHome />Home
     </div>
     </NavLink>
     <NavLink  className={({isActive}) => isActive?'text-blue-600 border-b-2 border-blue-600 font-medium text-[16px] mr-6 ':'font-medium  text-[16px] mr-6 hover:text-blue-600'} to='/services'>
     <div className='flex gap-1 justify-center items-center'>
        <MdHomeRepairService
 />Services
     </div>
     </NavLink>
     <NavLink  className={({isActive}) => isActive?'text-blue-600 border-b-2 border-blue-600 font-medium text-[16px] mr-6 ':'font-medium  text-[16px] mr-6 hover:text-blue-600'} to='/Add-services'>
     <div className='flex gap-1 justify-center items-center'>
        <IoMdAddCircle
 />Add Service
     </div>
     </NavLink>
     <NavLink   className={({isActive}) => isActive?'text-blue-600 border-b-2 border-blue-600 font-medium text-[16px] mr-6 ':'font-medium  text-[16px] mr-6 hover:text-blue-600'} to='/My-service'>
     <div className='flex gap-1 justify-center items-center'>
        <FaUserCog
 />My Services
     </div>
     </NavLink>
     <NavLink  className={({isActive}) => isActive?'text-blue-600 border-b-2 border-blue-600 font-medium text-[16px] mr-6 ':'font-medium  text-[16px] mr-6 hover:text-blue-600'} to='/My-bookings'>
     <div className='flex gap-1 justify-center items-center'>
        <MdCalendarMonth
 />My Bookings
     </div>
     </NavLink>
    </div>
    </>
    return (
       <div className=" navbar bg-base-100 shadow-sm">
  
<div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {links}
      </ul>
    </div>
    <Link to='/' className=" text-xl">
        <p className='text-2xl font-bold'>Home<span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent '>Hero</span></p>
    </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
  <div className="navbar-end">
  <div className='flex gap-1'>
            <Link className='btn btn-primary hover:btn-secondary hover:scale-103' to='/auth/login' >
    <div className='flex items-center gap-1
    '>
        <IoLogInOutline />
        <p className='font-semibold text-[16px]'>Log in</p>
    </div>
    </Link>
            <Link className='btn btn-neutral hover:btn-secondary hover:scale-103' to='/auth/register' >
    <div className='flex items-center gap-1
    '>
        <FaUserPlus /> 
        <p className='font-semibold text-[16px]'>Register</p>
    </div>
    </Link>
          </div>
  </div>
</div>
    );
};

export default Navbar;