import express from 'express'
import {auth} from '../middleware/auth.js'
const router=express.Router()
function txid(){return 'txn_'+Math.random().toString(36).slice(2)+Date.now().toString(36)}
router.post('/dummy',auth,async(req,res)=>{try{const{amount,currency}=req.body;if(!(amount>=0))return res.status(400).json({message:'Invalid amount'});const id=txid();await new Promise(r=>setTimeout(r,500));res.json({ok:true,transactionId:id,provider:'dummy',currency:currency||'USD'})}catch(e){res.status(500).json({message:'Payment error'})}})
export default router
