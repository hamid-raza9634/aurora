import connectDB from '@/lib/db';import {Food} from '@/models';import {ok,fail} from '@/lib/http';export const runtime='nodejs';
export async function GET(){try{await connectDB();const foods=await Food.find({available:true}).sort({category:1,name:1}).lean();return ok(foods)}catch(e){console.error(e);return fail('Could not load menu',500)}}
