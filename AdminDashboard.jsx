import React,{useEffect,useState} from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'
export default function AdminDashboard(){
  const[summary,setSummary]=useState(null)
  useEffect(()=>{api.get('/analytics/summary').then(r=>setSummary(r.data))},[])
  return <div className='space-y-4'><div className='flex justify-between items-center'><h1 className='text-2xl font-bold'>Admin Dashboard</h1><Link to='/admin/events' className='btn'>Manage Events</Link></div>{!summary?'Loading...':(<div className='grid md:grid-cols-4 gap-4'><div className='card'><p className='text-sm text-gray-500'>Revenue</p><p className='text-2xl font-bold'>${summary.totalRevenue}</p></div><div className='card'><p className='text-sm text-gray-500'>Tickets Sold</p><p className='text-2xl font-bold'>{summary.totalTickets}</p></div><div className='card'><p className='text-sm text-gray-500'>Events</p><p className='text-2xl font-bold'>{summary.totalEvents}</p></div><div className='card'><p className='text-sm text-gray-500'>Attendees</p><p className='text-2xl font-bold'>{summary.attendees}</p></div></div>)}</div>
}