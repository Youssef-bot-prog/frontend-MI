import React,{useEffect,useState} from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
export default function AdminEvents(){
  const[events,setEvents]=useState([])
  const load=()=>api.get('/events').then(r=>setEvents(r.data))
  useEffect(()=>{load()},[])
  const remove=async id=>{if(!confirm('Delete this event?'))return;await api.delete(`/events/${id}`);load()}
  return <div className='space-y-4'><div className='flex justify-between items-center'><h1 className='text-2xl font-bold'>Manage Events</h1><Link to='/admin/events/new' className='btn'>+ New Event</Link></div><div className='grid gap-3'>{events.map(e=>(<div key={e._id} className='card flex justify-between items-center'><div><p className='font-semibold'>{e.title}</p><p className='text-sm text-gray-600'>{new Date(e.date).toLocaleString()} — {e.venue}</p><p className='text-sm'>Seats: {e.seatsTotal} | Reserved: {e.reservedSeats?.length||0}</p></div><div className='flex gap-2'><Link className='btn' to={`/admin/events/${e._id}`}>Edit</Link><button className='btn bg-red-600 hover:bg-red-700' onClick={()=>remove(e._id)}>Delete</button></div></div>))}</div></div>
}