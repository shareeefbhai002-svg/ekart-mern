import mongoose from 'mongoose';
const schema = new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
 items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},name:String,image:String,price:Number,quantity:Number}],
 shippingAddress:{name:String,email:String,line1:String,line2:String,city:String,state:String,postalCode:String},
 subtotal:Number,deliveryFee:Number,total:Number,
 paymentMethod:{type:String,enum:['COD','ONLINE'],default:'COD'},
 paymentStatus:{type:String,enum:['Pending','Paid','Failed'],default:'Pending'},
 status:{type:String,enum:['Pending','Confirmed','Processing','Shipped','Out for Delivery','Delivered','Cancelled'],default:'Pending'}
},{timestamps:true});
export default mongoose.model('Order',schema);
