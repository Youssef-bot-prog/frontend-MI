import mongoose from 'mongoose'
const ticketSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},event:{type:mongoose.Schema.Types.ObjectId,ref:'Event',required:true},seat:{type:String,required:true},pricePaid:{type:Number,required:true},status:{type:String,enum:['valid','used','canceled'],default:'valid'},qrCode:{type:String},paymentProvider:{type:String,default:'dummy'},paymentStatus:{type:String,enum:['succeeded','failed'],default:'succeeded'},paymentTransactionId:{type:String}},{timestamps:true})
ticketSchema.index({user:1});ticketSchema.index({event:1})
export default mongoose.model('Ticket',ticketSchema)
