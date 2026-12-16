import Product from '../models/Product.js';
import {asyncHandler} from '../utils/asyncHandler.js';
export const list=asyncHandler(async(req,res)=>{
 const {q,category,minPrice,maxPrice,sort='newest',page=1,limit=12,available}=req.query;
 const filter={isActive:true};if(category)filter.category=category;if(available==='true')filter.stock={$gt:0};
 if(minPrice||maxPrice)filter.price={...(minPrice?{$gte:Number(minPrice)}:{}),...(maxPrice?{$lte:Number(maxPrice)}:{})};
 if(q)filter.$text={$search:q};
 const sortMap={price_asc:{price:1},price_desc:{price:-1},rating:{rating:-1},newest:{createdAt:-1}};
 const p=Math.max(1,Number(page)),l=Math.min(48,Math.max(1,Number(limit)));
 const [products,total]=await Promise.all([Product.find(filter).sort(sortMap[sort]||sortMap.newest).skip((p-1)*l).limit(l),Product.countDocuments(filter)]);
 res.json({products,pagination:{page:p,limit:l,total,pages:Math.ceil(total/l)}});
});
export const detail=asyncHandler(async(req,res)=>{const p=await Product.findOne({_id:req.params.id,isActive:true});if(!p)return res.status(404).json({message:'Product not found'});res.json({product:p});});
