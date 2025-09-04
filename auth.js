import jwt from 'jsonwebtoken'
import User from '../models/User.js'
export const auth=async(req,res,next)=>{try{const header=req.headers.authorization||'';const token=header.startsWith('Bearer ')?header.slice(7):null;if(!token)return res.status(401).json({message:'No token'});const decoded=jwt.verify(token,process.env.JWT_SECRET||'dev_secret');const user=await User.findById(decoded.id).select('-password');if(!user)return res.status(401).json({message:'User not found'});req.user=user;next()}catch(e){return res.status(401).json({message:'Invalid token'})}}
export const requireRole=(role)=>(req,res,next)=>{if(!req.user||req.user.role!==role)return res.status(403).json({message:'Forbidden'});next()}
