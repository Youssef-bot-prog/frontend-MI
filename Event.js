import mongoose from 'mongoose'
const eventSchema=new mongoose.Schema({title:{type:String,required:true},description:{type:String},date:{type:Date,required:true},venue:{type:String,required:true},price:{type:Number,required:true,min:0},seatsRows:{type:Number,default:10},seatsCols:{type:Number,default:10},seatsTotal:{type:Number,required:true},reservedSeats:[{type:String}],popularity:{type:Number,default:0}},{timestamps:true})
export default mongoose.model('Event',eventSchema)
