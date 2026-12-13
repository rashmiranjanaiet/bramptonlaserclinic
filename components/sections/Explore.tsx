'use client'
import {useEffect,useRef,useState} from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import {ArrowUpRight,MoveHorizontal} from 'lucide-react'
import {motion,MotionConfig} from 'motion/react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {services,site,phone,tel} from '@/data/clinic'
import {Book} from '../layout/Header'
const SkinAnatomy=dynamic(()=>import('../three/SkinAnatomy'),{ssr:false})
export function Treatments({hideHeading=false}:{hideHeading?:boolean}){
const treatmentServices=[{name:'Overview',description:'Explore treatment guides for women and men.'},...services.filter((_,index)=>![6,7,8].includes(index))]
const [i,set]=useState(0),s=treatmentServices[i]
const detailHref=`/treatments/${['overview','hair-removal','skin-rejuvenation','lash-extensions','lash-lift','microblading','facial-vessels'][i]}`
useEffect(()=>{function update(e:Event){const value=(e as CustomEvent<number>).detail;if(value<6)set(value+1)}window.addEventListener('preview',update);return()=>window.removeEventListener('preview',update)},[])
return <section className="blockpad" id="treatments"><noscript>{treatmentServices.map(v=><details key={v.name}><summary>{v.name}</summary><p>{v.description}</p></details>)}</noscript>{!hideHeading&&<><div className="eyebrow"><span/>Our Services</div><h2>Treatments</h2></>}
<div className="split treatment-selector"><div>{treatmentServices.map((v,j)=><button key={v.name} className="row" aria-pressed={i===j} onClick={()=>{set(j);if(innerWidth<=760)requestAnimationFrame(()=>document.querySelector('#treatments article')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))}}>{v.name}<ArrowUpRight/></button>)}</div>
<article aria-live="polite"><a className="service-reel service-reel-link" href={detailHref} aria-label={`Explore ${s.name} details`}><Image key={i} className="service-selected-image" alt={s.name} src={i===0?'/images/treatment-overview/overview-hero.png':`/images/service-selector/${String(i).padStart(2,'0')}.png`} fill sizes="(max-width:760px) 95vw, 42vw"/><span>View treatment details ↗</span></a>
<h3>{s.name}</h3><p>{s.description}</p><a className="textlink" href={detailHref}>Explore full details →</a><Book/></article></div></section>}
const anatomy=[
  {name:'Epidermis',detail:'The outer protective layer contains melanin. Light passes through or is absorbed here depending on wavelength and skin pigmentation. Surface cooling and settings help limit unwanted heating.',x:72,y:31},
  {name:'Dermis',detail:'The dermis contains collagen, blood vessels and hair follicles. Some rejuvenation treatments create controlled heat here, followed by tissue repair and collagen remodeling over time.',x:68,y:55},
  {name:'Hair follicle',detail:'For laser hair reduction, melanin in the hair shaft and follicle absorbs light and converts it to heat. The aim is to impair structures that produce hair while limiting injury to surrounding skin.',x:26,y:55},
  {name:'Blood vessel',detail:'For vascular treatments, hemoglobin in a vessel absorbs selected wavelengths. Heat can damage the vessel wall so the body gradually clears the treated vessel.',x:72,y:76},
  {name:'Subcutaneous tissue',detail:'Fat and connective tissue sit beneath the dermis. This illustration shows the layer for orientation; it is not the intended target of the skin rejuvenation example.',x:49,y:83},
  {name:'Light and heat',detail:'Laser or pulsed light energy is absorbed by a target such as melanin, hemoglobin or water. The target, depth and tissue response depend on the device, wavelength and settings; the glowing path shown is symbolic.',x:53,y:44},
]
export function Technology(){
const [index,set]=useState(0)
return <section id="technology"><div className="split blockpad"><div><div className="eyebrow"><span/>Skin Typing</div><h2>How Skin <em>Rejuvenation</em> Works</h2>
<p>Select a part of the skin illustration to see how light based treatments interact with it.</p>
<div className="anatomy-detail" aria-live="polite"><span>0{index+1} / 0{anatomy.length}</span><h3>{anatomy[index].name}</h3><p>{anatomy[index].detail}</p></div>
<div className="anatomy-list">{anatomy.map((part,i)=><button key={part.name} aria-pressed={index===i} onClick={()=>set(i)}>{part.name}</button>)}</div>
</div><div><div className="anatomy-model"><SkinAnatomy selected={index} onSelect={set}/></div><small>Drag to rotate, scroll to zoom, or click a part. The beam and tissue proportions are illustrative; real treatment depth and effects vary by device and settings.</small><small className="anatomy-source">Learn more: <a href="https://pubmed.ncbi.nlm.nih.gov/35165220/" target="_blank" rel="noopener noreferrer">skin rejuvenation review</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK560613/" target="_blank" rel="noopener noreferrer">selective photothermolysis</a></small></div></div></section>}
export function Compare(){
  const [value,set]=useState(50),[pair,choose]=useState(1)
  const imageFrame=useRef<HTMLDivElement>(null)
  const manuallyAdjusted=useRef(false)

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const motion=gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)',()=>{
      const reveal=ScrollTrigger.create({
        trigger:imageFrame.current,
        start:'top 85%',
        end:'+=160',
        onUpdate:({progress})=>{
          if(!manuallyAdjusted.current)set(Math.round(75-50*progress))
        },
      })
      return ()=>reveal.kill()
    })
    return ()=>motion.revert()
  },[])

  return <div className="results">
    <h3>Before &amp; After</h3>
    <p hidden>Published examples from outside physicians. These are not documented Brampton Laser Clinic results.</p>
    <div ref={imageFrame} className="compare" role="group" aria-label={pair===1?"Cheek pigmentation comparison":"Facial redness comparison"}>
      {[0,1].map(i=><div key={i} style={{clipPath:i?'inset(0 0 0 '+value+'%)':'none'}}><Image unoptimized src={'/images/skin_rej'+pair+'.jpg'} width={409} height={149} alt="" style={{left:i?'-104.5%':0}}/></div>)}
      <MoveHorizontal aria-hidden style={{left:value+'%'}}/>
      <input type="range" aria-label="Reveal before photo on the left" value={value} onChange={e=>{
        manuallyAdjusted.current=true
        set(e.target.valueAsNumber)
      }}/>
    </div>
    <div className="flex justify-between"><small>Before</small><small>After</small></div>
    <p hidden>Photos courtesy of {pair===1?'Haneef Alibhai, MD':'Sean Doherty, MD, Boston Plastic Surgery Associates'}.</p>
    <button className="textlink" onClick={()=>choose(3-pair)}>View other example →</button>
  </div>
}
export function Consultation(){
const [name,set]=useState(''),[review,show]=useState(false)
useEffect(()=>{function pick(e:Event){set((e as CustomEvent).detail);show(false)}window.addEventListener('selectService',pick);return()=>window.removeEventListener('selectService',pick)},[])
return <form method="dialog" onChange={()=>show(false)} onSubmit={e=>{e.preventDefault();show(true)}}>
<label>Name<input name="name" autoComplete="name" required pattern=".*\S.*"/></label>
<label>Email<input name="email" type="email" required autoComplete="email"/></label>
<label>Phone<input name="phone" type="tel" autoComplete="tel" pattern="(?:[+0-9 .\(\)\-]*[0-9]){10,15}" title="Enter 10–15 digits, ending in a digit" required/></label>
<label>Treatment<select value={name} required onChange={e=>set(e.target.value)}><option value="">Select a treatment</option>{services.map(s=><option key={s.name}>{s.name}</option>)}</select></label>
<label className="wide">Message (optional)<textarea rows={3} placeholder="Please leave out sensitive medical information."/></label>
<button className="cta">Check details <ArrowUpRight size={17}/></button>
<div role="status" className="wide">{review&&<>Your details are complete. Nothing has been sent or booked. Call <a className="underline" href={tel}>{phone}</a> to discuss {name}.</>}</div></form>}
