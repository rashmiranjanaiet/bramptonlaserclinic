"use client";
import {useEffect,useRef,useState} from 'react'
import Image from 'next/image'
import {ArrowUpRight} from 'lucide-react'
import styles from './clinical-studies.module.css'

export default function ClinicalContent(){
 const rail=useRef<HTMLDivElement>(null)
 const [hovered,pause]=useState(false)
 useEffect(()=>{if(hovered||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let frame=0;let previous=0;const tick=(time:number)=>{const el=rail.current;if(el&&previous){const end=el.scrollWidth-el.clientWidth;el.scrollLeft=el.scrollLeft>=end-1?0:Math.min(end,el.scrollLeft+(time-previous)*0.025)}previous=time;frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[hovered])
 return <>
    <section id="research-intro" className={`blockpad ${styles.cardsSection}`}>
      <div className="eyebrow"><span/>Research library</div><h2>Clinical Studies</h2><p>Explore research by treatment topic. These publications describe technology and do not predict individual results.</p>
      <div ref={rail} className={styles.cards} onMouseEnter={()=>pause(true)} onMouseLeave={()=>pause(false)} onFocus={()=>pause(true)} onBlur={()=>pause(false)} onTouchStart={()=>pause(true)} onTouchEnd={()=>pause(false)}>{[
        ['Vascular Lesions','/images/service-selector/08.png','vascular-lesions'],
        ['Hair Removal','/images/service-selector/01.png','hair-removal'],
        ['Skin Typing','/images/service-selector/07.png','skin-typing'],
        ['Before & After','/images/gallery-before-after.webp','before-after'],
        ['Photorejuvenation','/images/service-selector/05.png','photorejuvenation'],
      ].map(([name,src,href])=><a className={styles.studyCard} href={`/clinical-studies/${href}`} key={name}><span className={styles.cardImage}><Image src={src} alt="" fill sizes="(max-width:760px) 100vw, 31vw"/></span><span className={styles.cardLabel}>{name}<ArrowUpRight size={22}/></span></a>)}</div>
    </section>

 </>
}
