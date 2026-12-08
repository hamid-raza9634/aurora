import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });


import mongoose from 'mongoose';

import bcrypt from 'bcryptjs';
import { Admin,Food,Table,Category,Review,Setting } from '../models/index.js';
import { seedFoods,tableSeed,restaurantDefaults } from '../lib/data.js';
import { config } from 'dotenv';
config({path:'.env.local'});
async function main(){
 if(!process.env.MONGODB_URI)throw Error('MONGODB_URI is missing');
 if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw Error('ADMIN_EMAIL and ADMIN_PASSWORD are required');
 await mongoose.connect(process.env.MONGODB_URI);
 await Admin.updateOne({email:process.env.ADMIN_EMAIL.toLowerCase()},{$set:{email:process.env.ADMIN_EMAIL.toLowerCase(),passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'}},{upsert:true});
 for(const food of seedFoods)await Food.updateOne({name:food.name},{$set:food},{upsert:true});
 for(const table of tableSeed)await Table.updateOne({number:table.number},{$setOnInsert:table},{upsert:true});
 for(const name of ['Starters','Main Course','Desserts','Beverages'])await Category.updateOne({name},{$setOnInsert:{name}},{upsert:true});
 await Setting.updateOne({key:'restaurant'},{$set:{value:restaurantDefaults}},{upsert:true});
 const samples=[['Ali Khan',5,'Amazing food and beautiful atmosphere.'],['Sara Ahmed',5,'Loved the pasta and friendly service.'],['Usman Malik',4,'Great place for family dinners.'],['Ayesha Noor',5,'Wonderful experience and delicious food.']];
 for(const [name,rating,message] of samples)await Review.updateOne({name,message},{$setOnInsert:{name,rating,message,approved:true,sample:true}},{upsert:true});
 console.log('AURORA seed completed: admin, 16 dishes, 15 tables, categories, settings and sample reviews.');
 await mongoose.disconnect();
}
main().catch(async e=>{console.error(e);await mongoose.disconnect().catch(()=>{});process.exit(1)});
