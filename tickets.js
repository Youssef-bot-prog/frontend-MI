import express from 'express'
import Ticket from '../models/Ticket.js'
import Event from '../models/Event.js'
import {auth,requireRole} from '../middleware/auth.js'
import {generateQR} from '../utils/qr.js'
const router=express.Router()
router.get('/mine',auth,async(req,res)=>{const t=await Ticket.find({user:req.user._id}).populate('event');res.json(t)})
router.post('/book',auth,async(req,res)=>{try{const{eventId,seat,paymentTransactionId}=req.body;const ev=await Event.findById(eventId);if(!ev)return res.status(404).json({message:'Event not found'});if(ev.reservedSeats.includes(seat))return res.status(400).json({message:'Seat already booked'});ev.reservedSeats.push(seat);ev.popularity+=1;await ev.save();const payload={userId:String(req.user._id),eventId:String(ev._id),seat,at:Date.now()};const qr=await generateQR(payload);const ticket=await Ticket.create({user:req.user._id,event:ev._id,seat,pricePaid:ev.price,qrCode:qr,paymentTransactionId});res.status(201).json(await ticket.populate('event'))}catch(e){res.status(400).json({message:'Booking failed'})}})
router.post('/verify',auth,requireRole('admin'),async(req,res)=>{const{ticketId}=req.body;const t=await Ticket.findById(ticketId).populate('event user');if(!t)return res.status(404).json({message:'Ticket not found'});if(t.status!=='valid')return res.status(400).json({message:'Ticket is '+t.status});t.status='used';await t.save();res.json({ok:true,ticket:t})})
export default router
