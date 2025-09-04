import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import Event from '../models/Event.js'
import Ticket from '../models/Ticket.js'
import {generateQR} from '../utils/qr.js'
dotenv.config()
const MONGO_URI=process.env.MONGO_URI||'mongodb://127.0.0.1:27017/eventx'
await mongoose.connect(MONGO_URI)
await Promise.all([User.deleteMany({}),Event.deleteMany({}),Ticket.deleteMany({})])
const admin=await User.create({name:'Admin',email:process.env.SEED_ADMIN_EMAIL||'admin@eventx.io',password:process.env.SEED_ADMIN_PASSWORD||'Admin@123',role:'admin'})
const users=await User.insertMany([{name:'Omar Ali',email:'omar@example.com',password:'User@123',age:23,gender:'male',interests:['music','tech'],location:'Cairo'},{name:'Sara Nabil',email:'sara@example.com',password:'User@123',age:29,gender:'female',interests:['art','travel'],location:'Giza'},{name:'Laila Hassan',email:'laila@example.com',password:'User@123',age:35,gender:'female',interests:['sports','food'],location:'Alexandria'}])
const now=new Date();const day=24*60*60*1000
const events=await Event.insertMany([{title:'Tech Summit 2025',description:'Annual tech conference',date:new Date(now.getTime()+7*day),venue:'Nile Convention Center',price:150,seatsRows:8,seatsCols:12,seatsTotal:96,reservedSeats:[]},{title:'Jazz Night',description:'Live jazz night',date:new Date(now.getTime()+2*day),venue:'Downtown Theater',price:80,seatsRows:10,seatsCols:10,seatsTotal:100,reservedSeats:[]},{title:'Startup Pitch Day',description:'Pitch to investors',date:new Date(now.getTime()+30*day),venue:'Smart Village',price:50,seatsRows:6,seatsCols:10,seatsTotal:60,reservedSeats:[]}])
async function book(u,ev,seat){ev.reservedSeats.push(seat);await ev.save();const qr=await generateQR({userId:String(u._id),eventId:String(ev._id),seat});return Ticket.create({user:u._id,event:ev._id,seat,pricePaid:ev.price,qrCode:qr,paymentTransactionId:'seed-'+Date.now(),paymentStatus:'succeeded'})}
await book(users[0],events[0],'A1');await book(users[1],events[0],'A2');await book(users[2],events[1],'B4')
await mongoose.disconnect();process.exit(0)
