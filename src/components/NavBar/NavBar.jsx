import React, { useState } from 'react';
import Link from './Link';
import { Menu,X } from 'lucide-react';
const navigationData = [
  { id: 1, name: "Home", path: "/home" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" }
];

const NavBar = () => { 
  const [open, setOpen] = useState(false)
  const links =    navigationData.map(route=>  <Link key={route.id} route={route}></Link>)
    return (
        <nav className='flex justify-between mx-10 '>
          <span className='flex gap-3' onClick={()=> setOpen(!open)}>
           {open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu> }
              <ul className={`md:hidden absolute duration-1000
               bg-yellow-400 rounded-lg p-3 
              ${open ? 'top-8': '-top-40'}`}>
              {
                links
              }
           </ul>
              <h3>My navbar</h3>
          </span>
          <ul  className='md:flex hidden'>
            {
            links
            }
          </ul>

            {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blogs">Blogs</a></li>
                <li className='mr-10'><a href="/help">Help</a></li>
            </ul> */}
            <button>Sign In</button>
        </nav>
    );
};

export default NavBar;