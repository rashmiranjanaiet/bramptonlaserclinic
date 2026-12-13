import PageShell from '@/components/layout/PageShell'
import Image from 'next/image'
import {ArrowLeft,ArrowUpRight} from 'lucide-react'
import {notFound} from 'next/navigation'
import {pdfLibrary} from '@/data/pdfLibrary'
import styles from '../clinical-studies.module.css'

const topics = [
  {slug:'vascular-lesions',name:'Vascular Lesions',image:'/images/vascular-legs-portrait.png',index:0},
  {slug:'hair-removal',name:'Hair Removal',image:'/images/hair-removal-research.png',index:1},
  {slug:'skin-typing',name:'Skin Typing',image:'/images/service-selector/07.png',index:2},
  {slug:'photorejuvenation',name:'Photorejuvenation',image:'/images/service-selector/05.png',index:3},
]
export function generateStaticParams(){return topics.map(({slug})=>({topic:slug}))}
export default async function Page({params}:{params:Promise<{topic:string}>}){
  const {topic}=await params
  const selected=topics.find(item=>item.slug===topic)
  if(!selected)notFound()
  const group=pdfLibrary[selected.index]
  return <PageShell title={selected.name} kicker="Clinical Studies" hideHero>
    <section className={`blockpad ${styles.detail}`}>
      <a className={styles.back} href="/clinical-studies"><ArrowLeft size={18}/> All Clinical Studies</a>
      <div className={`${styles.detailLead} ${topic==='vascular-lesions'?styles.vascularLead:''} ${topic==='hair-removal'?styles.hairLead:''}`}><div><div className="eyebrow"><span/>Research library</div><h1>{selected.name}</h1><p>Browse {group.items.length} research documents related to {selected.name.toLowerCase()}. These publications describe research and technology; they do not predict individual results.</p></div><div className={styles.detailImage}><Image src={selected.image} alt={selected.name} fill priority sizes="(max-width:760px) 100vw, 55vw"/></div></div>
      <div className={styles.detailItems}>{group.items.map((item,n)=><a key={item.file} href={'/pdf/'+item.file} target="_blank" rel="noopener noreferrer"><span>{String(n+1).padStart(2,'0')}</span><Image src="/images/pdf-artwork.png" alt="PDF" width={38} height={38} className={styles.pdfIcon}/><strong>{item.title}</strong><ArrowUpRight size={20}/></a>)}</div>
    </section>
  </PageShell>
}
