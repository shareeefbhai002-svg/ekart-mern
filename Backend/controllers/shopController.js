import Cart from '../models/Cart.js';import Product from '../models/Product.js';import Order from '../models/Order.js';import Address from '../models/Address.js';import {asyncHandler} from '../utils/asyncHandler.js';
export const getCart=asyncHandler(async(req,res)=>{let c=await Cart.findOne({user:req.user.id}).populate('items.product');res.json({cart:c||{items:[]}})});
export const addCart=asyncHandler(async(req,res)=>{
 const p=await Product.findOne({_id:req.body.productId,isActive:true});if(!p)return res.status(404).json({message:'Product not found'});
 const qty=Math.max(1,Math.min(20,Number(req.body.quantity)||1));if(p.stock<qty)return res.status(400).json({message:'Not enough stock'});
 let c=await Cart.findOne({user:req.user.id})||await Cart.create({user:req.user.id,items:[]});const i=c.items.find(x=>x.product.toString()===p.id);
 if(i)i.quantity=Math.min(20,i.quantity+qty);else c.items.push({product:p.id,quantity:qty});await c.save();await c.populate('items.product');res.json({cart:c});
});
export const updateCart=asyncHandler(async(req,res)=>{const c=await Cart.findOne({user:req.user.id});if(!c)return res.status(404).json({message:'Cart empty'});const i=c.items.id(req.params.itemId);if(!i)return res.status(404).json({message:'Item not found'});i.quantity=Math.max(1,Math.min(20,Number(req.body.quantity)||1));await c.save();await c.populate('items.product');res.json({cart:c})});
export const removeCart=asyncHandler(async(req,res)=>{const c=await Cart.findOne({user:req.user.id});if(c){c.items=c.items.filter(i=>i.id!==req.params.itemId);await c.save();await c.populate('items.product')}res.json({cart:c||{items:[]}})});
export const clearCart=asyncHandler(async(req,res)=>{await Cart.findOneAndUpdate({user:req.user.id},{items:[]},{upsert:true});res.json({message:'Cart cleared'})});
export const createOrder=asyncHandler(async(req,res)=>{
 const cart=await Cart.findOne({user:req.user.id}).populate('items.product');if(!cart?.items.length)return res.status(400).json({message:'Your cart is empty'});
 const a=req.body.shippingAddress||{};for(const k of ['name','email','line1','city','state','postalCode'])if(!a[k])return res.status(400).json({message:`${k} is required`});
 if(req.body.paymentMethod==='ONLINE')return res.status(400).json({message:'Online payments are not configured. Choose COD.'});
 const items=[];let subtotal=0;
 for(const i of cart.items){const p=await Product.findById(i.product._id);if(!p||!p.isActive||p.stock<i.quantity)return res.status(409).json({message:`Insufficient stock for ${i.product.name}`});const price=p.discountPrice&&p.discountPrice<p.price?p.discountPrice:p.price;items.push({product:p._id,name:p.name,image:p.images[0]||'',price,quantity:i.quantity});subtotal+=price*i.quantity;}
 for(const i of cart.items){const updated=await Product.findOneAndUpdate({_id:i.product._id,stock:{$gte:i.quantity}},{$inc:{stock:-i.quantity}},{new:true});if(!updated)return res.status(409).json({message:'Stock changed. Refresh cart and try again.'});}
 const deliveryFee=subtotal>=999?0:49;const order=await Order.create({user:req.user.id,items,shippingAddress:a,subtotal,deliveryFee,total:subtotal+deliveryFee,paymentMethod:'COD',paymentStatus:'Pending'});
 cart.items=[];await cart.save();res.status(201).json({order});
});
export const myOrders=asyncHandler(async(req,res)=>res.json({orders:await Order.find({user:req.user.id}).sort({createdAt:-1})}));
export const orderDetail=asyncHandler(async(req,res)=>{const o=await Order.findOne({_id:req.params.id,user:req.user.id});if(!o)return res.status(404).json({message:'Order not found'});res.json({order:o})});
export const cancelOrder=asyncHandler(async(req,res)=>{const o=await Order.findOne({_id:req.params.id,user:req.user.id});if(!o)return res.status(404).json({message:'Order not found'});if(!['Pending','Confirmed'].includes(o.status))return res.status(400).json({message:'This order can no longer be cancelled'});o.status='Cancelled';for(const i of o.items)if(i.product)await Product.updateOne({_id:i.product},{$inc:{stock:i.quantity}});await o.save();res.json({order:o})});
export const addresses=asyncHandler(async(req,res)=>res.json({addresses:await Address.find({user:req.user.id})}));
export const addAddress=asyncHandler(async(req,res)=>{const a=await Address.create({...req.body,user:req.user.id});res.status(201).json({address:a})});
export const deleteAddress=asyncHandler(async(req,res)=>{await Address.deleteOne({_id:req.params.id,user:req.user.id});res.json({message:'Address deleted'})});
