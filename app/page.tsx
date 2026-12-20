import {services,wa} from "../components/data";
export default function Home(){return <>
<section className="hero"><div className="heroGrid"><div className="heroCopy">
<h1>Exceptional <em>whole person</em> centered care.</h1>
<p>IVF, obstetrics, surgery and family care in Rumuolumeni, Port Harcourt. One hospital for the moments that change a family, and the care that follows.</p>
<div className="actions"><a className="btn green" href="/book/">Book an appointment</a><a className="btn light" href="tel:+2348120120629">Call 0812 012 0629</a></div>
<div className="trust"><span>Open 24 hours</span><span>HMO accepted</span><span>IVF & maternity</span></div>
</div><figure className="heroImg" style={{margin:0}}><img src="/images/hero-mother.webp" alt="Mother holding her newborn baby with a clinician nearby"/><figcaption>Open 24 hours · Rumuolumeni</figcaption></figure></div></section>

<section className="section mint"><div className="wrap"><div className="head"><h2>Care for every<br/>stage of family life.</h2><p>From fertility and pregnancy to surgery, children's health and everyday outpatient care.</p></div>
<div className="grid">{services.map(([n,d])=><article className="card" key={n}><div><h3>{n}</h3><p className="muted" style={{marginTop:10}}>{d}</p></div><a href={wa(n)} aria-label={`Ask about ${n} on WhatsApp`}>Ask about this care ↗</a></article>)}</div></div></section>

<section className="section"><div className="wrap split"><img src="/images/fertility.webp" alt="Couple speaking privately with a fertility doctor"/><div>
<h2>A private path to parenthood.</h2><p className="muted" style={{margin:"20px 0 26px",fontSize:19}}>Fertility care begins with listening. Start with a confidential consultation, understand your options, and agree a plan before treatment begins.</p>
<a className="btn" href="/ivf-fertility/">Explore IVF & fertility</a></div></div></section>

<section className="section peach"><div className="wrap split"><div>
<h2>From first scan to first hello.</h2><p style={{margin:"20px 0 26px",fontSize:19}}>Antenatal care, ultrasound, delivery, special baby care and immunization support, with a team that knows your journey.</p>
<a className="btn green" href="/maternity/">Maternity at Beulah</a></div>
<img src="/images/ultrasound.webp" alt="Expectant mother during an ultrasound appointment"/></div></section>

<section className="section dark"><div className="wrap"><p className="quote">“A very hospitable environment, and my daughter was treated promptly.”</p>
<p style={{marginTop:18,color:"#C7D6E4"}}>A Beulah family's experience, shared on our social pages.</p>
<div className="steps"><div className="step"><b>Whole person</b><p>We treat the person, not only the condition.</p></div><div className="step"><b>Mother & child</b><p>Fertility, maternity and paediatrics under one roof.</p></div><div className="step"><b>Day and night</b><p>Open 24 hours for inpatient and urgent care.</p></div><div className="step"><b>HMO accepted</b><p>Hygeia listed. Ask us about your HMO.</p></div></div></div></section>

<section className="section"><div className="wrap split"><div><h2>Find us in Rumuolumeni.</h2>
<p className="muted" style={{margin:"20px 0",fontSize:19}}>34 Douglas Road, by Chinda Road, off Ada-George Road, Rumuolumeni, Port Harcourt, Rivers State.</p>
<p><b>Open 24 hours</b> · 0812 012 0629</p><div className="actions" style={{marginTop:26}}><a className="btn green" href="/book/">Book an appointment</a><a className="btn light" href="https://www.google.com/maps/search/?api=1&query=4.818543,6.961657">Get directions ↗</a></div></div>
<img src="/images/reception.webp" alt="Bright hospital reception and corridor"/></div></section>
</>}
