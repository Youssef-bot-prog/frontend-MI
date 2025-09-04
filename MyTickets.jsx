import React,{useEffect,useState} from 'react'
import api from '../api/axios'
import { QRCodeCanvas } from 'qrcode.react'
export default function MyTickets(){
  const[tickets,setTickets]=useState([])
  useEffect(()=>{api.get('/tickets/mine').then(r=>setTickets(r.data))},[])
  return <div className='grid md:grid-cols-2 gap-4'>{tickets.map(t=>(<div className='card' key={t._id}><h3 className='text-lg font-semibold'>{t.event?.title}</h3><p className='text-gray-600'>{new Date(t.event?.date).toLocaleString()} — {t.event?.venue}</p><p className='mt-2'>Seat: <b>{t.seat}</b></p><p>Status: <b className='uppercase'>{t.status}</b></p><div className='mt-3 flex gap-4 items-center'>{t.qrCode?<img src={t.qrCode} alt='QR' className='w-28 h-28'/>:<QRCodeCanvas value={t._id} size={128}/>}</div></div>))}</div>
}