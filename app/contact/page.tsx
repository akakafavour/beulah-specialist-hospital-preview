import {wa} from "../../components/data";
export default function Page(){return <section className="section"><div className="wrap">
<div className="pageHero" style={{paddingTop:10}}><h1>Talk to Beulah</h1><p>Appointments, HMO questions, directions, or choosing the right clinic. Start here.</p></div>
<div className="grid">
<article className="card"><h3>Call or WhatsApp</h3><p className="muted">0812 012 0629<br/>Open 24 hours</p><a href={wa("an appointment")}>Message on WhatsApp ↗</a></article>
<article className="card"><h3>Visit us</h3><p className="muted">34 Douglas Road, by Chinda Road, off Ada-George Road, Rumuolumeni, Port Harcourt.</p><a href="https://www.google.com/maps/search/?api=1&query=4.818543,6.961657">Get directions ↗</a></article>
<article className="card"><h3>Follow along</h3><p className="muted">Health guidance and hospital updates on social media.</p><a href="https://instagram.com/beulahshltd">Instagram @beulahshltd ↗</a></article>
</div></div></section>}
