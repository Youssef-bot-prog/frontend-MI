import React from 'react'
import { Link,NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Navbar(){
  const{user,logout}=useAuth()
  return <nav className='bg-white shadow sticky top-0 z-10'><div className='max-w-6xl mx-auto p-4 flex justify-between items-center'><Link to='/' className='font-bold text-xl'>EventX</Link><div className='flex gap-4 items-center'><NavLink to='/events' className='link'>Events</NavLink>{user?.role==='admin'&&(<><NavLink to='/admin' className='link'>Admin</NavLink><NavLink to='/analytics' className='link'>Analytics</NavLink></>)}{user&&<NavLink to='/tickets' className='link'>My Tickets</NavLink>}{!user?(<><NavLink to='/login' className='link'>Login</NavLink><NavLink to='/register' className='link'>Register</NavLink></>):(<button className='btn' onClick={logout}>Logout</button>)}</div></div></nav>
}