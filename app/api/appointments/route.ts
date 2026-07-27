import {NextResponse} from 'next/server';import {adminSupabase} from '@/lib/supabase';
export async function POST(req:Request){try{const body=await req.json();const {error}=await adminSupabase().from('appointments').insert({...body,status:'pending'});if(error) throw error;return NextResponse.json({ok:true});}catch(e){return NextResponse.json({ok:false,error:String(e)},{status:500})}}
