import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Login(){
  const nav=useNavigate();const{login}=useAuth()
  const[email,setEmail]=useState('admin@eventx.io');const[password,setPassword]=useState('Admin@123');const[error,setError]=useState('')
  const submit=async e=>{e.preventDefault();setError('');try{await login(email,password);nav('/')}catch(err){setError(err?.response?.data?.message||'Login failed')}}
  return <div className='max-w-md mx-auto card mt-10'><h1 className='text-2xl font-bold mb-4'>Login</h1>{error&&<div className='text-red-600 mb-2'>{error}</div>}<form onSubmit={submit} className='space-y-3'><input className='input' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)}/><input className='input' type='password' placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)}/><button className='btn w-full'>Login</button></form></div>
}