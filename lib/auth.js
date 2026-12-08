import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
const COOKIE = 'aurora_admin_session';
function secret(){ const s=process.env.AUTH_SECRET; if(!s || s.length<32) throw new Error('AUTH_SECRET must contain at least 32 characters'); return s; }
function sign(payload){ const data=Buffer.from(JSON.stringify(payload)).toString('base64url'); const sig=crypto.createHmac('sha256',secret()).update(data).digest('base64url'); return `${data}.${sig}`; }
function verify(token){ try { const [data,sig]=token.split('.'); const expected=crypto.createHmac('sha256',secret()).update(data).digest(); const actual=Buffer.from(sig,'base64url'); if(actual.length!==expected.length || !crypto.timingSafeEqual(actual,expected)) return null; const p=JSON.parse(Buffer.from(data,'base64url').toString()); return p.exp>Date.now()?p:null; } catch { return null; } }
export function createSession(email){ return sign({ email, exp:Date.now()+1000*60*60*24*5 }); }
export async function getSession(){ const store=await cookies(); const token=store.get(COOKIE)?.value; return token?verify(token):null; }
export async function requireAdmin(){ const session=await getSession(); if(!session) throw new Error('UNAUTHORIZED'); return session; }
export function setSession(response, token){ response.cookies.set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*24*5}); return response; }
export function clearSession(response){ response.cookies.set(COOKIE,'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:0}); return response; }
export function authError(error){ if(error.message==='UNAUTHORIZED') return NextResponse.json({success:false,message:'Authentication required'},{status:401}); throw error; }
