import { NextResponse } from 'next/server';
export function ok(data, status=200) { return NextResponse.json({ success:true, data }, { status }); }
export function fail(message, status=400) { return NextResponse.json({ success:false, message }, { status }); }
export async function bodyOf(req) { try { return await req.json(); } catch { return null; } }
