import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.js'
import eventRoutes from './routes/events.js'
import ticketRoutes from './routes/tickets.js'
import analyticsRoutes from './routes/analytics.js'
import paymentsRoutes from './routes/payments.js'
dotenv.config()
const app=express()
app.use(express.json({limit:'2mb'}))
app.use(cookieParser())
app.use(morgan('dev'))
app.use(cors({origin:process.env.CORS_ORIGIN?.split(',')||'*',credentials:true}))
const MONGO_URI=process.env.MONGO_URI||'mongodb://127.0.0.1:27017/eventx'
mongoose.connect(MONGO_URI).then(()=>console.log('MongoDB connected')).catch(e=>console.error('Mongo error',e))
app.get('/api/health',(req,res)=>res.json({ok:true,time:new Date().toISOString()}))
app.use('/api/auth',authRoutes)
app.use('/api/events',eventRoutes)
app.use('/api/tickets',ticketRoutes)
app.use('/api/analytics',analyticsRoutes)
app.use('/api/payments',paymentsRoutes)
const PORT=process.env.PORT||5000
app.listen(PORT,()=>console.log('API http://localhost:'+PORT))
