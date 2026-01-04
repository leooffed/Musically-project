'use client';

import { useRouter } from 'next/navigation';
import React from 'react'
import { BiSearch } from 'react-icons/bi';
import { HiHome } from 'react-icons/hi';
import { RxCaretLeft, RxCaretRight } from 'react-icons/rx';
import { twMerge } from 'tailwind-merge';
import Button from './Button';

interface HeaderProps {
    children?: React.ReactNode;
    className?: string;
}

const Header = ({ children, className }: HeaderProps) => {
    const routes = useRouter();

    const handleLogout = () => {
        // Add your logout logic here
    }
  return (
    <div className={twMerge(`h-fit bg-gradient-to-b from-emerald-900 p-6`, className)}>
      
      <div className='w-full mb-4 flex items-center justify-between'>
        <div className='hidden md:flex gap-x-2 items-center'>
           <button onClick={() => routes.back()} className='rounded-full bg-black flex items-center justify-center hover:opacity-75 transition cursor-pointer'>
              <RxCaretLeft size={34} className='text-white' />
           </button>
           <button onClick={() => routes.forward()} className='rounded-full bg-black flex items-center justify-center hover:opacity-75 transition cursor-pointer'>
              <RxCaretRight size={34} className='text-white' />
           </button>
        </div>
        <div className='flex md:hidden gap-x-2 items-center'>
            <button className='rounded-full p-2 bg-white flex items-center justify-center hover:opacity-75 transition'>
                <HiHome className='text-black' size={20} />
            </button>
            <button className='rounded-full p-2 bg-white flex items-center justify-center hover:opacity-75 transition'>
                <BiSearch className='text-black' size={20} />
            </button>
        </div>
        <div className='flex justify-between items-center gap-x-4'>
            <>
             <div>
                <Button className='bg-transparent text-neutral-300 font-medium' onClick={() => {}}>
                    Sign Up
                </Button>
             </div>
             <div>
                <Button className='bg-white px-6 py-2' onClick={() => {}}>
                    Log In
                </Button>
             </div>
            </>
        </div>
      </div>
        {children}
    </div>
  )
}

export default Header
