'use client';

import Image from 'next/image';
import Link from 'next/link';
import {BadgeCheck,CheckCircle2,MapPin,MessageCircle,Search,ShieldCheck,Star,Stethoscope,Video} from 'lucide-react';
import {animate,domAnimation,LazyMotion,m,useInView,useReducedMotion} from 'framer-motion';
import {useEffect,useRef,useState} from 'react';

function AnimatedNumber({to,suffix='' ,decimals=0}:{to:number;suffix?:string;decimals?:number}){
  const ref=useRef<HTMLSpanElement>(null);const inView=useInView(ref,{once:true,margin:'-30px'});const[value,setValue]=useState(0);const reduce=useReducedMotion();
  useEffect(()=>{if(!inView)return;if(reduce){setValue(to);return}const controls=animate(0,to,{duration:1.35,ease:'easeOut',onUpdate:setValue});return()=>controls.stop()},[inView,reduce,to]);
  return <span ref={ref}>{value.toFixed(decimals)}{suffix}</span>
}

export default function PremiumHero(){
  const reduce=useReducedMotion();
  const rise={initial:{opacity:0,y:22},animate:{opacity:1,y:0}};
  return <LazyMotion features={domAnimation}><section className="premium-hero" id="home">
    <div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
    <div className="container premium-hero-grid">
      <m.div className="premium-hero-copy" initial={reduce?false:"initial"} animate="animate" transition={{staggerChildren:.09}}>
        <m.div className="hero-trust-pill" variants={rise} transition={{duration:.5}}><span><ShieldCheck size={15}/></span> Trusted digital healthcare for Indian families</m.div>
        <m.h1 variants={rise} transition={{duration:.58}}>Healthcare that puts<br/><em>your family first.</em></m.h1>
        <m.p variants={rise} transition={{duration:.58}}>Connect with verified doctors, understand your symptoms and book trusted careâ€”all from the comfort of home.</m.p>
        <m.form action="/doctors" className="premium-search" variants={rise} transition={{duration:.58}}>
          <Search size={22}/><label className="sr-only" htmlFor="hero-search">Search doctor, symptom or disease</label><input id="hero-search" name="q" placeholder="Search doctor, symptom or disease" autoComplete="off"/><span className="search-divider"/><MapPin size={18}/><input className="hero-city-input" name="city" placeholder="City" aria-label="City"/><button type="submit">Search</button>
        </m.form>
        <m.div className="popular-searches" variants={rise}><span>Popular:</span>{['General Physician','Knee pain','Weight management'].map(x=><Link href={`/doctors?q=${encodeURIComponent(x)}`} key={x}>{x}</Link>)}</m.div>
        <m.div className="hero-social-proof" variants={rise} transition={{duration:.58}}>
          <div className="patient-avatars"><Image src="/assets/hero-indian-couple.jpg" width={38} height={38} alt="Arogyamax patient"/><Image src="/assets/weight-management.jpg" width={38} height={38} alt="Arogyamax patient"/><Image src="/assets/knee-pain.jpg" width={38} height={38} alt="Arogyamax patient"/></div>
          <div><strong>Trusted by 3,000+ patients</strong><span><Star size={13} fill="currentColor"/> 4.9 average patient rating</span></div>
        </m.div>
      </m.div>

      <m.div className="premium-hero-visual" initial={reduce?false:{opacity:0,scale:.97,x:22}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.75,ease:[.22,1,.36,1]}}>
        <div className="hero-image-shell"><Image src="/assets/hero-indian-couple.jpg" alt="Healthy Indian family supported by Arogyamax doctors" fill priority fetchPriority="high" quality={88} sizes="(max-width: 900px) 92vw, 46vw"/></div>
        <m.div className="verified-doctor-card glass-card" animate={reduce?undefined:{y:[0,-7,0]}} transition={{duration:4.6,repeat:Infinity,ease:'easeInOut'}}><span className="doctor-mini-photo"><Image src="/assets/video-consultation.jpg" alt="Arogyamax verified Indian doctor" fill sizes="54px"/></span><div><strong><BadgeCheck size={15}/> Verified Doctors</strong><small>Qualified care professionals</small></div></m.div>
        <m.div className="available-care-card glass-card" animate={reduce?undefined:{y:[0,6,0]}} transition={{duration:5.2,repeat:Infinity,ease:'easeInOut',delay:.4}}><span className="live-dot"/><div><strong>Doctors available now</strong><small>Average response under 10 min</small></div><Video size={19}/></m.div>
        <Link className="hero-whatsapp-card" href="https://wa.me/919999999999?text=Hello%20Arogyamax%2C%20I%20need%20help." target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/><span><strong>Need help?</strong><small>Chat on WhatsApp</small></span></Link>
        <div className="visual-seal"><Stethoscope/><span>Arogyamax<br/><strong>Care Network</strong></span></div>
      </m.div>
    </div>

    <div className="container hero-stat-bar">
      <m.article initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><strong><AnimatedNumber to={3000} suffix="+"/></strong><span>Patients trust Arogyamax</span></m.article>
      <m.article initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.08}}><strong><AnimatedNumber to={50} suffix="+"/></strong><span>Verified care professionals</span></m.article>
      <m.article initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.16}}><strong><AnimatedNumber to={4.9} suffix="/5" decimals={1}/></strong><span>Average patient rating</span></m.article>
      <m.article initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.24}}><strong><CheckCircle2/> 100%</strong><span>Private and secure</span></m.article>
    </div>
  </section></LazyMotion>
}


