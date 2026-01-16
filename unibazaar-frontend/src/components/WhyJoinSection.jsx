import React from "react";
import { FaChartLine, FaBolt, FaUsers, FaShieldAlt } from "react-icons/fa";
import "./WhyJoinSection.css";

const cards=[
{
    icon:<FaChartLine/>,
    title:"Earn More",
    short:"Increase your Revenue",
    long:"Reach Thousands of Students and Boost your Sales through targeted campus listings and promotions."
},
{
    icon:<FaBolt/>,
    title:"Fast Setup",
    short:"Quick Onboarding ",
    long: "Create your seller profile and list items in minutes — simple forms and step-by-step guidance."
},
{
    icon:<FaUsers/>,
    title:"Grow Audience",
    short:"Find Buyers Fast ",
    long: "Tap into a student-first audience that's active and looking for campus deals everyday."
},
{
    icon:<FaShieldAlt/>,
    title:"Safe and Reliable",
    short:"Secure Transactions",
    long: "We prioritize trust: verified listings, clear meetup tips, and safety guidance for both buyers and sellers."
},
];


export default function WhyJoinSection() {
    return (
     <section className="why-section">
     <div className="why-inner">
     <h2 className="why-title">Why Join Uni Bazaar</h2>

     <div className="why-grid">
     {cards.map((c,i) =>(
        <div className="why-card" key={i} tabIndex={0} aria-labelledby={`why-${i}-title`}>
        <div className="why-icon">{c.icon}</div>
      <h3 id={`why-${i}-title`} className="why-head">
              {c.title}
       </h3>

        <p className="why-short">{c.short}</p>

        <div className="why-more" aria-hidden="true">
                <p>{c.long}</p>
              </div>
              </div>
         ))}
         </div>
        </div>
     </section>
    );
}