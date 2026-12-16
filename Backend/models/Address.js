import mongoose from 'mongoose';
const schema = new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},name:{type:String,required:true},email:{type:String,required:true},line1:{type:String,required:true},line2:String,city:{type:String,required:true},state:{type:String,required:true},postalCode:{type:String,required:true},isDefault:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model('Address',schema);
