import React, { useState } from 'react';
import Link from './Link'
import { Menu, X } from 'lucide-react';


const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];

const Navbar = () => {
    const [MenuOpen, setMenuOpen] = useState(false)
    const links =  navLinks.map(route => <Link key={route.id} route={route}></Link>)
    return (
        <nav className='mt-3 text-black flex justify-between items-center p-5 rounded-4xl bg-gray-200'>
            <span className='flex cursor-pointer' onClick={()=> setMenuOpen(!MenuOpen)}>
                {
                    MenuOpen ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>
                }
                <ul className={`bg-gray-200 flex flex-col gap-3 py-3 rounded-2xl md:hidden px-6 absolute duration-1000 ${MenuOpen ? 'top-28' : '-top-60'}`}>
                    {
                        links
                    }
                </ul>
            <h3 className='ml-4'>My Navbar</h3>
            </span>
            <ul className='md:flex gap-4 hidden'>
                {
                   links
                }
            </ul>

            {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}
            <button className='btn rounded-3xl'>Sign In</button>
        </nav>
    );
};

export default Navbar;