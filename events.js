import express from 'express'
import Event from '../models/Event.js'
import {auth,requireRole} from '../middleware/auth.js'
const router=express.Router()
router.get('/',async(req,res)=>{try{const{q,status}=req.query;const now=new Date();const filter={};if(q)filter.title={$regex:q,$options:'i'};if(status==='upcoming')filter.date={$gt:now};if(status==='closed')filter.date={$lt:now};if(status==='active'){const in24=new Date(now.getTime()+24*3600*1000);filter.date={$gte:now,$lte:in24}};const events=await Event.find(filter).sort({date:1}).limit(200);res.json(events)}catch(e){res.status(500).json({message:'Failed to fetch events'})}})
router.get('/:id',async(req,res)=>{const ev=await Event.findById(req.params.id);if(!ev)return res.status(404).json({message:'Event not found'});res.json(ev)})
router.post('/',auth,requireRole('admin'),async(req,res)=>{try{const{title,description,date,venue,price,seatsRows=10,seatsCols=10}=req.body;const seatsTotal=seatsRows*seatsCols;const ev=await Event.create({title,description,date,venue,price,seatsRows,seatsCols,seatsTotal,reservedSeats:[]});res.status(201).json(ev)}catch(e){res.status(400).json({message:'Create failed'})}})
router.put('/:id',auth,requireRole('admin'),async(req,res)=>{try{const{title,description,date,venue,price,seatsRows,seatsCols}=req.body;const update={title,description,date,venue,price};if(seatsRows&&seatsCols){update.seatsRows=seatsRows;update.seatsCols=seatsCols;update.seatsTotal=seatsRows*seatsCols}const ev=await Event.findByIdAndUpdate(req.params.id,update,{new:true});res.json(ev)}catch(e){res.status(400).json({message:'Update failed'})}})
router.delete('/:id',auth,requireRole('admin'),async(req,res)=>{await Event.findByIdAndDelete(req.params.id);res.json({ok:true})})
router.get('/:id/seats',async(req,res)=>{const ev=await Event.findById(req.params.id);if(!ev)return res.status(404).json({message:'Event not found'});res.json({seatsRows:ev.seatsRows,seatsCols:ev.seatsCols,reservedSeats:ev.reservedSeats})})
export default router
