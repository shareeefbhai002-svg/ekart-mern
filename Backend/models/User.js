import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:80},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},
  password:{type:String,required:true,select:false,minlength:8},
  role:{type:String,enum:['user','admin'],default:'user'},
  isActive:{type:Boolean,default:true},
  resetToken:String,resetExpires:Date
},{timestamps:true});
export default mongoose.model('User',userSchema);
