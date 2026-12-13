'use client';
import {useEffect,useRef} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react';
import {services} from '@/data/clinic';

const paths=['hair-removal','skin-rejuvenation','lash-extensions','lash-lift','microblading','facial-vessels','','facial-vessels'];
export default function HomeTreatmentCarousel(){
  const track=useRef<HTMLDivElement>(null);
  const move=(direction:number)=>{
    const element=track.current;
    const card=element?.querySelector<HTMLElement>('.home-treatment-card');
    if(!element||!card)return;
    const gap=parseFloat(getComputedStyle(element).columnGap)||0;
    const step=card.offsetWidth+gap;
    const index=Math.round(element.scrollLeft/step);
    element.scrollTo({left:Math.max(0,Math.min(element.scrollWidth-element.clientWidth,(index+direction)*step)),behavior:'smooth'});
  };
  useEffect(()=>{
    const element=track.current;
    if(!element)return;
    let lastStep=0;
    const onWheel=(event:WheelEvent)=>{
      if(Math.abs(event.deltaY)<Math.abs(event.deltaX))return;
      const bounds=element.getBoundingClientRect();
      const headerHeight=document.querySelector('header')?.getBoundingClientRect().height??0;
      if(bounds.top>headerHeight+8||bounds.bottom<headerHeight+160)return;
      const atStart=element.scrollLeft<=1;
      const atEnd=element.scrollLeft+element.clientWidth>=element.scrollWidth-1;
      if((event.deltaY<0&&atStart)||(event.deltaY>0&&atEnd))return;
      event.preventDefault();
      if(Date.now()-lastStep<450)return;
      lastStep=Date.now();
      const card=element.querySelector<HTMLElement>('.home-treatment-card');
      if(!card)return;
      const gap=parseFloat(getComputedStyle(element).columnGap)||0;
      const step=card.offsetWidth+gap;
      const index=Math.round(element.scrollLeft/step);
      element.scrollTo({left:Math.max(0,Math.min(element.scrollWidth-element.clientWidth,(index+Math.sign(event.deltaY))*step)),behavior:'smooth'});
    };
    element.addEventListener('wheel',onWheel,{passive:false});
    return()=>element.removeEventListener('wheel',onWheel);
  },[]);
  return <section className="home-treatment-carousel" id="treatments" aria-labelledby="home-treatments-title">
    <div className="home-treatment-heading"><div className="eyebrow"><span/>Our Services</div><h2 id="home-treatments-title">Treatments</h2><div className="home-treatment-controls"><p>Scroll to explore our treatments</p><div><button type="button" onClick={()=>move(-1)} aria-label="Previous treatment"><ArrowLeft/></button><button type="button" onClick={()=>move(1)} aria-label="Next treatment"><ArrowRight/></button></div></div></div>
    <div className="home-treatment-track" ref={track}>
      {services.map((service,index)=>{
        const href=index===8?'/dermaloca-facials':index===6?'/treatments#technology':`/treatments/${paths[index]}`;
        return <Link className="home-treatment-card" key={service.name} href={href}>
          <div className="home-treatment-photo"><Image src={`/images/service-selector/${String(index+1).padStart(2,'0')}.png`} alt="" fill sizes="(max-width:700px) 82vw, 31vw"/></div>
          <div className="home-treatment-label"><h3>{index===8?'Dermalogica Facials':service.name}</h3><ArrowUpRight aria-hidden="true"/></div>
        </Link>;
      })}
    </div>
  </section>;
}
