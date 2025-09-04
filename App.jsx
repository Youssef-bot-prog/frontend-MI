import React from 'react'
import { Routes,Route,Navigate } from 'react-router-dom'
import AuthProvider from './context/AuthContext'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import EventsList from './pages/EventsList'
import EventDetails from './pages/EventDetails'
import MyTickets from './pages/MyTickets'
import AdminDashboard from './pages/AdminDashboard'
import AdminEvents from './pages/AdminEvents'
import AdminEventForm from './pages/AdminEventForm'
import Analytics from './pages/Analytics'
import ProtectedRoute from './components/ProtectedRoute'
export default function App(){
  return <AuthProvider><Navbar/><div className='max-w-6xl mx-auto p-4'><Routes><Route path='/' element={<Navigate to='/events'/>}/><Route path='/login' element={<Login/>}/><Route path='/register' element={<Register/>}/><Route path='/events' element={<EventsList/>}/><Route path='/events/:id' element={<EventDetails/>}/><Route path='/tickets' element={<ProtectedRoute><MyTickets/></ProtectedRoute>}/><Route path='/admin' element={<ProtectedRoute role='admin'><AdminDashboard/></ProtectedRoute>}/><Route path='/admin/events' element={<ProtectedRoute role='admin'><AdminEvents/></ProtectedRoute>}/><Route path='/admin/events/new' element={<ProtectedRoute role='admin'><AdminEventForm/></ProtectedRoute>}/><Route path='/admin/events/:id' element={<ProtectedRoute role='admin'><AdminEventForm/></ProtectedRoute>}/><Route path='/analytics' element={<ProtectedRoute role='admin'><Analytics/></ProtectedRoute>}/><Route path='*' element={<div>Not Found</div>}/></Routes></div></AuthProvider>
}