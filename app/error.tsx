'use client';
import {useEffect} from 'react';
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){useEffect(()=>{console.error(error)},[error]);return <main className="section"><div className="container error-state"><span>Something went wrong</span><h1>We could not load this page.</h1><p>Your information is safe. Please try again or return to the homepage.</p><button className="btn btn-primary" onClick={reset}>Try again</button></div></main>}
