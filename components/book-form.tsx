"use client";
import {useState} from "react";
import {services} from "./data";
export default function BookForm(){
const [service,setService]=useState(services[0][0]);const [date,setDate]=useState("");const [time,setTime]=useState("10:00 AM");const [name,setName]=useState("");
const today=new Date().toISOString().slice(0,10);const msg=`Hello Beulah Specialist Hospital, my name is ${name||"..."}. I would like to book ${service} on ${date||"a date to confirm"} at ${time}. Please confirm availability.`;
return <div className="split" style={{alignItems:"start"}}><form onSubmit={e=>e.preventDefault()}>
<label>Service<select value={service} onChange={e=>setService(e.target.value)}>{services.map(([n])=><option key={n}>{n}</option>)}</select></label>
<label>Preferred date<span className="hint" id="date-hint">Choose a future date. The hospital confirms availability on WhatsApp.</span><input type="date" min={today} aria-describedby="date-hint" value={date} onChange={e=>setDate(e.target.value)}/></label>
<label>Preferred time<select value={time} onChange={e=>setTime(e.target.value)}>{["9:00 AM","10:00 AM","11:30 AM","1:00 PM","3:00 PM","4:30 PM"].map(t=><option key={t}>{t}</option>)}</select></label>
<label>Your name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"/></label>
</form><div className="ticket" aria-live="polite"><h3>Your appointment request</h3>
<div><span>Service</span><b>{service}</b></div><div><span>Date</span><b>{date||"To confirm"}</b></div><div><span>Time</span><b>{time}</b></div><div><span>Name</span><b>{name||"Your name"}</b></div>
<a className="btn green" style={{width:"100%",marginTop:24}} href={"https://wa.me/2348120120629?text="+encodeURIComponent(msg)}>Send on WhatsApp ↗</a>
<p style={{marginTop:16,color:"#C7D6E4"}}>Emergency? Call <a href="tel:+2348120120629" style={{color:"#fff",fontWeight:700}}>0812 012 0629</a> instead.</p></div></div>}
