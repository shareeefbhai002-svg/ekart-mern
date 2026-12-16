import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,index:true},
  description:{type:String,required:true},
  category:{type:String,required:true,index:true},
  brand:{type:String,required:true},
  price:{type:Number,required:true,min:0},
  discountPrice:{type:Number,min:0},
  images:{type:[String],default:[]},
  stock:{type:Number,default:0,min:0},
  rating:{type:Number,default:4.2,min:0,max:5},
  featured:{type:Boolean,default:false},
  isActive:{type:Boolean,default:true}
},{timestamps:true});
schema.index({name:'text',description:'text',brand:'text'});
export default mongoose.model('Product',schema);
