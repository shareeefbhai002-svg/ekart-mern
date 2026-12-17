// import 'dotenv/config';
// import mongoose from 'mongoose';
// import Product from '../models/Product.js';

// // Demo catalogue: deliberately varied names, brands, prices and category-specific images.
// // Running `npm run seed` replaces the existing product catalogue.
// const catalogue = [
//  ['Electronics',[
//   ['Studio Wireless Headphones','SoundPeak',3499,'photo-1505740420928-5e560c06d30e'],['Portable Bluetooth Speaker','BoomBox',1899,'photo-1608043152269-423dbba4e7e1'],['Smart Fitness Watch','Pulse',4299,'photo-1523275335684-37898b6baf30'],['Mechanical Gaming Keyboard','KeyCraft',2799,'photo-1587829741301-dc798b83add3'],['Mirrorless Digital Camera','Optix',38999,'photo-1516035069371-29a1b244cc32'],['Wireless Earbuds Pro','Sonic',2499,'photo-1606220945770-b5b6c2c55bf1']]],
//  ['Fashion',[
//   ['Everyday Canvas Tote','Threadline',899,'photo-1544816155-12df9643f363'],['Classic Leather Wallet','Hide & Co',1199,'photo-1627123424574-724758594e93'],['Minimal Dial Wrist Watch','Northline',2599,'photo-1524592094714-0f0654e20314'],['Polarised Street Sunglasses','Soleil',1499,'photo-1511499767150-a48a237f0083'],['Structured Travel Backpack','CarryOn',2199,'photo-1553062407-98eeb64c6a62'],['Everyday White Sneakers','UrbanStep',2999,'photo-1542291026-7eec264c27ff']]],
//  ["Men's Clothing",[
//   ['Oxford Casual Shirt','Northline',1499,'photo-1596755094514-f87e34085b2c'],['Classic Cotton Crew T-Shirt','Threadline',599,'photo-1521572163474-6864f9cf17ab'],['Slim Fit Blue Denim','BlueOak',1799,'photo-1542272604-787c3835535d'],['Lightweight Bomber Jacket','UrbanCo',3299,'photo-1551028719-00167b16eac5'],['Everyday Chino Trousers','Northline',1599,'photo-1473966968600-fa801b869a1a'],['Casual Polo Shirt','Threadline',899,'photo-1586790170083-2f9ceadc732d']]],
//  ["Women's Clothing",[
//   ['Floral Summer Dress','Aster',1899,'photo-1515372039744-b8f02a3ae446'],['Soft Knit Cardigan','Aster',1699,'photo-1434389677669-e08b4cac3105'],['Tailored Wide Leg Trousers','ModeMuse',1999,'photo-1509631179647-0177331693ae'],['Everyday Crossbody Bag','ModeMuse',2299,'photo-1548036328-c9fa89d128fa'],['Printed Cotton Kurta','Aster',1299,'photo-1583391733956-6c78276477e1'],['Classic Denim Jacket','ModeMuse',2499,'photo-1543076447-215ad9ba6923']]],
//  ['Home & Kitchen',[
//   ['Stoneware Coffee Mug Set','DailyNest',799,'photo-1514228742587-6b1558fcca3d'],['Compact Air Fryer','HomeEase',5499,'photo-1585515320310-259814833e62'],['Bamboo Serving Board','DailyNest',999,'photo-1546549032-9571cd6b27df'],['Modern Table Lamp','LumaHome',1899,'photo-1507473885765-e6ed057f782c'],['Cotton Cushion Cover Set','DailyNest',699,'photo-1584100936595-c0654b55a2e2'],['Glass Water Pitcher','HomeEase',649,'photo-1546549032-9571cd6b27df']]],
//  ['Beauty & Personal Care',[
//   ['Hydrating Face Serum','GlowLab',899,'photo-1608248543803-ba4f8c70ae0b'],['Daily Moisture Cream','GlowLab',699,'photo-1556229010-6c3f2c9ca5f8'],['Botanical Hair Care Set','PureRoot',1199,'photo-1608248543803-ba4f8c70ae0b'],['Soft Bristle Makeup Brush Kit','GlowLab',799,'photo-1596462502278-27bfdc403348'],['Gentle Face Cleanser','PureRoot',549,'photo-1556228720-195a672e8a03'],['Everyday Skincare Essentials','GlowLab',1499,'photo-1601049541289-9b1b7bbbfe19']]],
//  ['Sports & Fitness',[
//   ['Non Slip Yoga Mat','FitForge',1199,'photo-1544367567-0f2fcb009e0b'],['Adjustable Dumbbell Pair','FitForge',2999,'photo-1583454110551-21f2fa2afe61'],['Lightweight Running Shoes','PaceLab',3499,'photo-1542291026-7eec264c27ff'],['Insulated Gym Bottle','FitForge',799,'photo-1602143407151-7111542de6e8'],['Resistance Band Kit','PaceLab',599,'photo-1598289431512-b97b0917affc'],['Sports Duffle Bag','FitForge',1499,'photo-151,']]],
//  ['Accessories',[
//   ['Classic Analog Watch','Northline',2299,'photo-1524805444758-089113d48a6d'],['Premium Leather Belt','Hide & Co',999,'photo-1624222247344-550fb8f6b7f8'],['Minimal Silver Pendant','Aster',1299,'photo-1611652022419-a9419f74343d'],['Travel Passport Holder','CarryOn',699,'photo-1548036328-c9fa89d128fa'],['Polarised Aviator Glasses','Soleil',1599,'photo-1511499767150-a48a237f0083'],['Everyday Baseball Cap','UrbanCo',499,'photo-151,']]]
// ];
// const description='A carefully selected EKart find, chosen for everyday comfort, practical design and dependable value.';
// await mongoose.connect(process.env.MONGO_URI);
// await Product.deleteMany({});
// const docs=[];
// for (const [category, products] of catalogue) for (const [name,brand,price,photo] of products) {
//  const safePhoto = /^photo-[a-zA-Z0-9-]+$/.test(photo) ? photo : 'photo-1523275335684-37898b6baf30';
//  docs.push({name,brand,category,description,price,discountPrice:Math.round(price*.88),images:[`https://images.unsplash.com/${safePhoto}?auto=format&fit=crop&w=900&q=85`],stock:8+(docs.length*7)%65,rating:Number((4+(docs.length%9)*.1).toFixed(1)),featured:docs.length%7===0,isActive:true});
// }
// await Product.insertMany(docs);
// console.log(`Seeded ${docs.length} varied demo products across ${catalogue.length} categories.`);
// await mongoose.disconnect();

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

// Demo catalogue
const catalogue = [
 ['Electronics',[
  ['Studio Wireless Headphones','SoundPeak',3499,'photo-1505740420928-5e560c06d30e'],
  ['Portable Bluetooth Speaker','BoomBox',1899,'photo-1608043152269-423dbba4e7e1'],
  ['Smart Fitness Watch','Pulse',4299,'photo-1523275335684-37898b6baf30'],
  ['Mechanical Gaming Keyboard','KeyCraft',2799,'photo-1587829741301-dc798b83add3'],
  ['Mirrorless Digital Camera','Optix',38999,'photo-1516035069371-29a1b244cc32'],
  ['Wireless Earbuds Pro','Sonic',2499,'photo-1606220945770-b5b6c2c55bf1']
 ]],
 ['Fashion',[
  ['Everyday Canvas Tote','Threadline',899,'photo-1544816155-12df9643f363'],
  ['Classic Leather Wallet','Hide & Co',1199,'photo-1627123424574-724758594e93'],
  ['Minimal Dial Wrist Watch','Northline',2599,'photo-1524592094714-0f0654e20314'],
  ['Polarised Street Sunglasses','Soleil',1499,'photo-1511499767150-a48a237f0083'],
  ['Structured Travel Backpack','CarryOn',2199,'photo-1553062407-98eeb64c6a62'],
  ['Everyday White Sneakers','UrbanStep',2999,'photo-1542291026-7eec264c27ff']
 ]],
 ["Men's Clothing",[
  ['Oxford Casual Shirt','Northline',1499,'photo-1596755094514-f87e34085b2c'],
  ['Classic Cotton Crew T-Shirt','Threadline',599,'photo-1521572163474-6864f9cf17ab'],
  ['Slim Fit Blue Denim','BlueOak',1799,'photo-1542272604-787c3835535d'],
  ['Lightweight Bomber Jacket','UrbanCo',3299,'photo-1551028719-00167b16eac5'],
  ['Everyday Chino Trousers','Northline',1599,'photo-1473966968600-fa801b869a1a'],
  ['Casual Polo Shirt','Threadline',899,'photo-1586790170083-2f9ceadc732d']
 ]],
 ["Women's Clothing",[
  ['Floral Summer Dress','Aster',1899,'photo-1515372039744-b8f02a3ae446'],
  ['Soft Knit Cardigan','Aster',1699,'photo-1434389677669-e08b4cac3105'],
  ['Tailored Wide Leg Trousers','ModeMuse',1999,'photo-1509631179647-0177331693ae'],
  ['Everyday Crossbody Bag','ModeMuse',2299,'photo-1548036328-c9fa89d128fa'],
  ['Printed Cotton Kurta','Aster',1299,'photo-1583391733956-6c78276477e1'],
  ['Classic Denim Jacket','ModeMuse',2499,'photo-1543076447-215ad9ba6923']
 ]],
 ['Home & Kitchen',[
  ['Stoneware Coffee Mug Set','DailyNest',799,'photo-1514228742587-6b1558fcca3d'],
  ['Compact Air Fryer','HomeEase',5499,'photo-1585515320310-259814833e62'],
  ['Bamboo Serving Board','DailyNest',999,'photo-1546549032-9571cd6b27df'],
  ['Modern Table Lamp','LumaHome',1899,'photo-1507473885765-e6ed057f782c'],
  ['Cotton Cushion Cover Set','DailyNest',699,'photo-1584100936595-c0654b55a2e2'],
  ['Glass Water Pitcher','HomeEase',649,'photo-1546549032-9571cd6b27df']
 ]],
 ['Beauty & Personal Care',[
  ['Hydrating Face Serum','GlowLab',899,'photo-1608248543803-ba4f8c70ae0b'],
  ['Daily Moisture Cream','GlowLab',699,'photo-1556229010-6c3f2c9ca5f8'],
  ['Botanical Hair Care Set','PureRoot',1199,'photo-1608248543803-ba4f8c70ae0b'],
  ['Soft Bristle Makeup Brush Kit','GlowLab',799,'photo-1596462502278-27bfdc403348'],
  ['Gentle Face Cleanser','PureRoot',549,'photo-1556228720-195a672e8a03'],
  ['Everyday Skincare Essentials','GlowLab',1499,'photo-1601049541289-9b1b7bbbfe19']
 ]],
 ['Sports & Fitness',[
  ['Non Slip Yoga Mat','FitForge',1199,'photo-1544367567-0f2fcb009e0b'],
  ['Adjustable Dumbbell Pair','FitForge',2999,'photo-1583454110551-21f2fa2afe61'],
  ['Lightweight Running Shoes','PaceLab',3499,'photo-1542291026-7eec264c27ff'],
  ['Insulated Gym Bottle','FitForge',799,'photo-1602143407151-7111542de6e8'],
  ['Resistance Band Kit','PaceLab',599,'photo-1598289431512-b97b0917affc'],
  ['Sports Duffle Bag','FitForge',1499,'photo-151,']
 ]],
 ['Accessories',[
  ['Classic Analog Watch','Northline',2299,'photo-1524805444758-089113d48a6d'],
  ['Premium Leather Belt','Hide & Co',999,'photo-1624222247344-550fb8f6b7f8'],
  ['Minimal Silver Pendant','Aster',1299,'photo-1611652022419-a9419f74343d'],
  ['Travel Passport Holder','CarryOn',699,'photo-1548036328-c9fa89d128fa'],
  ['Polarised Aviator Glasses','Soleil',1599,'photo-1511499767150-a48a237f0083'],
  ['Everyday Baseball Cap','UrbanCo',499,'photo-151,']
 ]]
];

const description = 'A carefully selected EKart find, chosen for everyday comfort, practical design and dependable value.';

async function seedProducts() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    await Product.deleteMany({});

    const docs = [];

    for (const [category, products] of catalogue) {
      for (const [name, brand, price, photo] of products) {
        const safePhoto = /^photo-[a-zA-Z0-9-]+$/.test(photo)
          ? photo
          : 'photo-1523275335684-37898b6baf30';

        docs.push({
          name,
          brand,
          category,
          description,
          price,
          discountPrice: Math.round(price * 0.88),
          images: [
            `https://images.unsplash.com/${safePhoto}?auto=format&fit=crop&w=900&q=85`
          ],
          stock: 8 + (docs.length * 7) % 65,
          rating: Number((4 + (docs.length % 9) * 0.1).toFixed(1)),
          featured: docs.length % 7 === 0,
          isActive: true
        });
      }
    }

    await Product.insertMany(docs);

    console.log(
      `Seeded ${docs.length} demo products across ${catalogue.length} categories.`
    );
  } catch (error) {
    console.error('Product seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
