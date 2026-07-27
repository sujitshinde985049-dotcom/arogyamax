import {NextResponse} from 'next/server';import {adminSupabase} from '@/lib/supabase';
export async function POST(req:Request){try{const body=await req.json();const {data,error}=await adminSupabase().from('doctors').insert(body).select().single();if(error) throw error;return NextResponse.json(data);}catch(e){return NextResponse.json({error:String(e)},{status:500})}}
