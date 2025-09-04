import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
const userSchema=new mongoose.Schema({name:{type:String,required:true},email:{type:String,unique:true,required:true,lowercase:true,index:true},password:{type:String,required:true},role:{type:String,enum:['user','admin'],default:'user'},age:{type:Number},gender:{type:String,enum:['male','female','other'],default:'other'},interests:[{type:String}],location:{type:String}},{timestamps:true})
userSchema.pre('save',async function(next){if(!this.isModified('password'))return next();const salt=await bcrypt.genSalt(10);this.password=await bcrypt.hash(this.password,salt);next()})
userSchema.methods.comparePassword=async function(p){return bcrypt.compare(p,this.password)}
export default mongoose.model('User',userSchema)
