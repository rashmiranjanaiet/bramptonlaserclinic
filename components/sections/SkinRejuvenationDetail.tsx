'use client';
import {useState} from 'react';
import Link from 'next/link';

const examples=[
  {file:'skin_rej1.jpg',title:'Photofacial · pigmentation',credit:'Haneef Alibhai, MD',ratio:'409 / 298'},
  {file:'skin_rej2.jpg',title:'Photofacial · redness',credit:'Sean Doherty, MD',ratio:'409 / 270'},
  {file:'skin_rej3.jpg',title:'Pigmented lesion',credit:'Amir Bajoghli, MD',ratio:'406 / 480'},
  {file:'skin_rej4.jpg',title:'Pigmented lesions · hands',credit:'Sean Doherty, MD',ratio:'409 / 442'},
  {file:'skin_rej5.jpg',title:'Vascular lesion · cheek',credit:'Randall Coverman, MD',ratio:'408 / 298'},
  {file:'skin_rej6.jpg',title:'Vascular lesion · chin',credit:'Michael Sinclair, MD',ratio:'409 / 256'},
] as const;
const studies=[
  ['Randomized Study of Intense Pulsed Light and Pulsed Dye Laser in the Treatment of Facial Telangiectasia','randomized-study-of-intense-pulsed-light.pdf'],
  ['Comparison of StarLux LuxG With Long Pulsed PDL, KTP, and Traditional IPL','comparison-of-starlux-luxg-with-long-pulsed-pdl.pdf'],
  ['Comparison Treatments for Vascular Lesions With the Vbeam and StarLux IPL','commparison-treatments-for-vascular-lesions-with-the-vbeam-and-ipl.pdf'],
  ['Split-Face Skin Rejuvenation of Photo-Aged Skin','split-face-skin-rejuvenation-of-photoaged-skin.pdf'],
] as const;
function Comparison({item}:{item:typeof examples[number]}){
  const [value,setValue]=useState(50);
  const backgroundImage=`url('/original-images/images/${item.file}')`;
  return <figure className="skin-comparison">
    <div className="skin-comparison-frame" style={{aspectRatio:item.ratio,backgroundImage,backgroundSize:'200% 100%',backgroundPosition:'left'}}>
      <div className="skin-comparison-after" style={{backgroundImage,clipPath:`inset(0 0 0 ${value}%)`}}/>
      <span className="skin-comparison-handle" style={{left:`${value}%`}} aria-hidden="true">↔</span>
      <input type="range" min="0" max="100" value={value} onChange={event=>setValue(Number(event.target.value))} aria-label={`Reveal before and after: ${item.title}`}/>
    </div>
    <div className="skin-comparison-labels"><span>Before</span><span>After</span></div>
    <figcaption><strong>{item.title}</strong><span>Courtesy of {item.credit}</span></figcaption>
  </figure>;
}
export default function SkinRejuvenationDetail(){
  return <>
    <section className="skin-detail-hero">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/skin-cleansing-sequence.gif" alt="Animated skincare cleansing sequence" />
      <div><div className="eyebrow"><span/>Treatment guide</div><h1>Skin Rejuvenation</h1><p>Explore light based treatments for visible pigment and vessel concerns.</p></div>
    </section>
    <article className="skin-detail-content blockpad">
      <Link className="textlink" href="/treatments">← Back to treatments</Link>
      <h2>Skin Rejuvenation Treatments for Pigment and Vessel Clearance</h2>
      <p>The clinic’s original guide describes pulsed light and laser options for visible pigmentation and vessels. It discusses concerns such as sun damage, uneven tone, rosacea related redness, telangiectasia and angiomas. The right approach depends on the condition, skin type and assessment by a qualified practitioner.</p>
      <section className="skin-detail-solution"><div><h2>How Skin Rejuvenation Works</h2><p>Selected wavelengths of light are absorbed by targets in the skin. Melanin absorbs energy in some pigmented lesions; hemoglobin absorbs energy in some vascular lesions. The resulting heat can affect the target, after which the body gradually clears treated tissue. The original guide calls this selective photothermolysis.</p><p>The original page describes StarLux and Palomar Icon systems and several handpieces. These are historical descriptions; ask the clinic which devices and treatments it currently offers.</p><h3>Benefits described by the original guide</h3><ul><li>Short treatment sessions</li><li>Options for different visible pigment and vessel concerns</li><li>Potentially limited downtime, depending on treatment</li></ul></div><figure>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/skin-vascular-progression.gif" alt="Animated illustration of light targeting a blood vessel beneath skin"/><figcaption>Conceptual animation of vascular light treatment. It does not show an individual result.</figcaption></figure></section>
      <section className="skin-detail-gallery"><h2>Before and After Examples</h2><p>Drag each slider to compare the original photos. These examples are credited to outside physicians on the clinic’s historical page. They are not documented Brampton Laser Clinic results.</p><div>{examples.map(item=><Comparison key={item.file} item={item}/>)}</div></section>
      <section className="skin-detail-studies"><h2>Clinical Studies</h2><p>Open or download the study PDFs linked from the original guide.</p>{studies.map(([title,file])=><a href={`/pdf/${file}`} target="_blank" rel="noopener noreferrer" key={file}><span>{title}</span><strong>PDF ↓</strong></a>)}</section>
      <p className="skin-detail-source">Adapted from the clinic’s <a href="https://www.bramptonlaserclinic.com/skin-rejuvenation.html" target="_blank" rel="noopener noreferrer">original Skin Rejuvenation page</a>. Confirm current equipment, suitability and expected recovery with the clinic.</p>
    </article>
  </>;
}
