import {wa} from "../../components/data";
export default function Page(){return <>
<section className="hero"><div className="wrap heroGrid"><div className="heroCopy"><h1>Your path to parenthood, handled privately.</h1>
<p>IVF and fertility care at Beulah starts with a confidential conversation, clear assessment and a plan you understand before you commit.</p>
<div className="actions"><a className="btn green" href={wa("a private IVF and fertility consultation")}>Request a private consultation</a></div></div>
<div className="arch heroImg"><img src="/images/fertility.webp" alt="Couple in a private fertility consultation"/></div></div></section>
<section className="section dark"><div className="wrap"><h2>What to expect</h2><div className="steps">
<div className="step"><b>Consultation</b><p>Meet the team and talk through your history and hopes.</p></div>
<div className="step"><b>Assessment</b><p>Tests and scans help us understand the right options.</p></div>
<div className="step"><b>Your plan</b><p>Costs, timing and next steps explained before treatment.</p></div>
<div className="step"><b>Follow-up</b><p>Care and guidance through treatment and beyond.</p></div></div>
<p style={{marginTop:28,color:"#C7D6E4"}}>Every fertility journey is different. We will never promise an outcome, and your enquiry stays private.</p></div></section>
<section className="section"><div className="wrap"><h2>Questions, answered quietly.</h2>
<details><summary>Do we both need to attend?</summary><p className="muted" style={{marginTop:12}}>Bringing your partner helps, but you can start the conversation on your own.</p></details>
<details><summary>How much does IVF cost?</summary><p className="muted" style={{marginTop:12}}>Cost depends on assessment and treatment plan. You receive a clear breakdown before treatment begins.</p></details>
<details><summary>Is my enquiry confidential?</summary><p className="muted" style={{marginTop:12}}>Yes. Send only what you are comfortable sharing, and the hospital will continue privately.</p></details>
</div></section></>}
