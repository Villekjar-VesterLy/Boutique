import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const content = {
  dk: { title: "VesterLy", subtitle: "Velkommen til jeres ophold", life: "Livet i sommerhuset" },
  en: { title: "VesterLy", subtitle: "Welcome to your stay", life: "Life in the summer house" },
  de: { title: "VesterLy", subtitle: "Willkommen zu Ihrem Aufenthalt", life: "Leben im Ferienhaus" }
};

function App(){
  const [lang,setLang]=useState("dk");

  useEffect(()=>{
    const saved=localStorage.getItem("lang");
    if(saved) setLang(saved);
  },[]);

  useEffect(()=>{
    localStorage.setItem("lang",lang);
  },[lang]);

  const c=content[lang];

  return(
    <div className="app">
      <div className="hero">
        <div className="lang">
          <button onClick={()=>setLang("dk")}>🇩🇰</button>
          <button onClick={()=>setLang("en")}>🇬🇧</button>
          <button onClick={()=>setLang("de")}>🇩🇪</button>
        </div>
        <h1>{c.title}</h1>
        <p>{c.subtitle}</p>
      </div>

      <div className="content">
        <h2>{c.life}</h2>
        <p>🌿 Slow down. Enjoy the calm. Feel the ocean.</p>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
