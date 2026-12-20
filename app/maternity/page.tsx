import {wa} from "../../components/data";
export default function Page(){return <>
<section className="hero"><div className="wrap heroGrid"><div className="heroCopy"><h1>From first scan to first hello.</h1>
<p>Antenatal care, ultrasound, delivery and special baby care in Rumuolumeni, with support for mother and baby at every visit.</p>
<div className="actions"><a className="btn green" href="/book/">Book antenatal care</a></div>
<div className="trust"><span>Antenatal</span><span>Delivery</span><span>Baby care</span><span>Immunization</span></div></div>
<div className="arch heroImg"><img src="/images/hero-mother.webp" alt="Mother holding her newborn baby"/></div></div></section>
<section className="section peach"><div className="wrap"><div className="head"><h2>Maternity care that stays with you.</h2><p>One team through pregnancy, birth and your baby's early care.</p></div>
<div className="grid">
<article className="card"><h3>Antenatal visits</h3><p className="muted">Regular checks, guidance and time for your questions.</p><a href={wa("antenatal care")}>Book antenatal ↗</a></article>
<article className="card"><h3>Ultrasound & imaging</h3><p className="muted">Scans that help you and your care team follow baby's progress.</p><a href={wa("an ultrasound scan")}>Book a scan ↗</a></article>
<article className="card"><h3>Delivery & baby care</h3><p className="muted">Delivery care, special baby care and immunization support.</p><a href={wa("delivery and baby care")}>Ask about delivery ↗</a></article>
</div></div></section>
<section className="section"><div className="wrap split"><img src="/images/ultrasound.webp" alt="Ultrasound appointment"/><div>
<p className="quote">“I delivered safely and returned for my baby's immunization.”</p><p className="muted" style={{marginTop:16}}>Shared by a Beulah mother on our social pages.</p></div></div></section></>}
