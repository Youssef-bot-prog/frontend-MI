import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Register(){
  const nav=useNavigate();const{register}=useAuth()
  const[form,setForm]=useState({name:'',email:'',password:''});const[error,setError]=useState('')
  const submit=async e=>{e.preventDefault();setError('');try{await register(form);nav('/')}catch(err){setError(err?.response?.data?.message||'Register failed')}}
  return <div className='max-w-md mx-auto card mt-10'><h1 className='text-2xl font-bold mb-4'>Register</h1>{error&&<div className='text-red-600 mb-2'>{error}</div>}<form onSubmit={submit} className='space-y-3'><input className='input' placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className='input' placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input className='input' type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button className='btn w-full'>Create account</button></form></div>
}