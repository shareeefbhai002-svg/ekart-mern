import 'dotenv/config';import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import User from '../models/User.js';
if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
await mongoose.connect(process.env.MONGO_URI);const email=process.env.ADMIN_EMAIL.toLowerCase();const hash=await bcrypt.hash(process.env.ADMIN_PASSWORD,12);
const user=await User.findOneAndUpdate({email},{name:process.env.ADMIN_NAME||'EKart Admin',email,password:hash,role:'admin',isActive:true},{upsert:true,new:true,setDefaultsOnInsert:true});console.log(`Admin ready: ${user.email}`);await mongoose.disconnect();
