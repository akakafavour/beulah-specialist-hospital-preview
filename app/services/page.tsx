import {services,wa} from "../../components/data";
export default function Page(){return <section className="section"><div className="wrap">
<div className="pageHero" style={{paddingTop:10}}><h1>Services & care</h1><p>Choose a service to see what it covers, then send your enquiry straight to the hospital on WhatsApp.</p></div>
{services.map(([n,d])=><details key={n}><summary>{n}</summary><p className="muted" style={{margin:"14px 0"}}>{d} Clinic days and preparation details are confirmed when you book.</p><a className="btn green" href={wa(n)}>Book this service ↗</a></details>)}
<div className="card" style={{marginTop:28,background:"#0B3C6C",color:"#fff"}}><h3>Not sure where to start?</h3><p>Tell us what is happening and we will point you to the right clinic.</p><a href={wa("choosing the right clinic")} style={{color:"#F2B98A"}}>Ask on WhatsApp ↗</a></div>
</div></section>}
