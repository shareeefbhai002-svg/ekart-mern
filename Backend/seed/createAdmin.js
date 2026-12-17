// import 'dotenv/config';import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import User from '../models/User.js';
// if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
// await mongoose.connect(process.env.MONGO_URI);const email=process.env.ADMIN_EMAIL.toLowerCase();const hash=await bcrypt.hash(process.env.ADMIN_PASSWORD,12);
// const user=await User.findOneAndUpdate({email},{name:process.env.ADMIN_NAME||'EKart Admin',email,password:hash,role:'admin',isActive:true},{upsert:true,new:true,setDefaultsOnInsert:true});console.log(`Admin ready: ${user.email}`);await mongoose.disconnect();



import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

async function createAdmin() {
  try {
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
    }

    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);

    const user = await User.findOneAndUpdate(
      { email },
      {
        name: process.env.ADMIN_NAME || 'EKart Admin',
        email,
        password: hash,
        role: 'admin',
        isActive: true
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      }
    );

    console.log(`Admin ready: ${user.email}`);
  } catch (error) {
    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
