import PageShell from '@/components/layout/PageShell'
import Image from 'next/image'
import {ArrowLeft,ArrowUpRight} from 'lucide-react'
import {notFound} from 'next/navigation'
import {pdfLibrary} from '@/data/pdfLibrary'
import {originalImages} from '@/data/originalImages'
import {Compare} from '@/components/sections/Explore'
import styles from '../clinical-studies.module.css'

const topics = [
  {slug:'vascular-lesions',name:'Vascular Lesions',image:'/images/vascular-legs-portrait.png',index:0},
  {slug:'hair-removal',name:'Hair Removal',image:'/images/hair-removal-research.png',index:1},
  {slug:'skin-typing',name:'Skin Typing',image:'/images/service-selector/07.png',index:2},
  {slug:'before-after',name:'Before & After',image:'/images/skin_rej1.jpg',index:-1},
  {slug:'photorejuvenation',name:'Photorejuvenation',image:'/images/service-selector/05.png',index:3},
]
export function generateStaticParams(){return topics.map(({slug})=>({topic:slug}))}
export default async function Page({params}:{params:Promise<{topic:string}>}){
  const {topic}=await params
  const selected=topics.find(item=>item.slug===topic)
  if(!selected)notFound()
  const group=selected.index>=0?pdfLibrary[selected.index]:null
  return <PageShell title={selected.name} kicker="Clinical Studies" hideHero>
    <section className={`blockpad ${styles.detail}`}>
      <a className={styles.back} href="/clinical-studies"><ArrowLeft size={18}/> All Clinical Studies</a>
      <div className={`${styles.detailLead} ${topic==='vascular-lesions'?styles.vascularLead:''} ${topic==='hair-removal'?styles.hairLead:''}`}><div><div className="eyebrow"><span/>Research library</div><h1>{selected.name}</h1><p>{group?`Browse ${group.items.length} research documents related to ${selected.name.toLowerCase()}. These publications describe research and technology; they do not predict individual results.`:'View published examples and the clinic image archive. The comparisons are attributed to outside physicians and are not documented Brampton Laser Clinic results.'}</p></div><div className={styles.detailImage}><Image src={selected.image} alt={selected.name} fill priority sizes="(max-width:760px) 100vw, 55vw"/></div></div>
      {group?<div className={styles.detailItems}>{group.items.map((item,n)=><a key={item.file} href={'/pdf/'+item.file} target="_blank" rel="noopener noreferrer"><span>{String(n+1).padStart(2,'0')}</span><Image src="/images/pdf-artwork.png" alt="PDF" width={38} height={38} className={styles.pdfIcon}/><strong>{item.title}</strong><ArrowUpRight size={20}/></a>)}</div>:<><Compare/><h2>Clinic image archive</h2><div className={styles.archive}>{originalImages.filter(item=>item.kind==='photo'&&['Homepage & Banners','Clinic & Services'].includes(item.category)).slice(0,8).map(item=><a href="/gallery" key={item.src}><Image src={item.src} alt={`${item.category} image from the original clinic website`} fill sizes="(max-width:760px) 45vw, 22vw"/></a>)}</div></>}
    </section>
  </PageShell>
}
