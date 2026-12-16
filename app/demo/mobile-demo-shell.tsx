"use client";

import {useLayoutEffect,useState,useRef} from "react";

const FRAME_WIDTH=414;
const FRAME_HEIGHT=868;
const VIEWPORT_GUTTER=32;

function getFrameScale(){
  if(typeof window==="undefined") return .86;
  return Math.min(
    1,
    (window.innerWidth-VIEWPORT_GUTTER)/FRAME_WIDTH,
    (window.innerHeight-VIEWPORT_GUTTER)/FRAME_HEIGHT
  );
}

export default function MobileDemoShell(){
  const [scale,setScale]=useState(getFrameScale);
  const iframe=useRef<HTMLIFrameElement>(null);
  const [ready,setReady]=useState(false);
  const screen=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    let observer:MutationObserver|undefined;
    const sample=()=>{
      const doc=iframe.current?.contentDocument;
      if(!doc?.body)return;
      doc.documentElement.classList.add("in-phone-demo");
      const colorAt=(x:number,y:number)=>{
        let node=doc.elementFromPoint(x,y);
        while(node){const color=doc.defaultView?.getComputedStyle(node).backgroundColor;if(color&&color!=="transparent"&&color!=="rgba(0, 0, 0, 0)")return color;node=node.parentElement}
        return "#fff";
      };
      const background=doc.querySelector(".reader")?colorAt(2,2):"#fff";
      screen.current?.style.setProperty("--demo-surface",background);
    };
    const connect=()=>{
      observer?.disconnect();
      sample();
      const doc=iframe.current?.contentDocument;
      if(doc?.body){observer=new MutationObserver(sample);observer.observe(doc.body,{childList:true,subtree:true});setReady(true)}
    };
    iframe.current?.addEventListener("load",connect);
    connect();
    return()=>{observer?.disconnect();iframe.current?.removeEventListener("load",connect)};
  },[]);

  useLayoutEffect(()=>{
    const updateScale=()=>setScale(getFrameScale());
    updateScale();
    window.addEventListener("resize",updateScale);
    return ()=>window.removeEventListener("resize",updateScale);
  },[]);

  return <main className="mobile-demo-stage">
    <section
      className="iphone-demo-frame"
      aria-label="Travel Library mobile app demo"
      style={{"--demo-frame-scale":scale} as React.CSSProperties}
    >
      <div ref={screen} className="iphone-demo-screen">
        <div className="demo-status-bar" aria-hidden="true">
          <span>9:41</span>
          <i className="demo-dynamic-island"/>
          <div className="demo-status-icons">
            <svg viewBox="0 0 18 14"><path d="M1 10h3v4H1zm4-3h3v7H5zm4-3h3v10H9zm4-3h3v13h-3z" fill="currentColor"/></svg>
            <svg viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4a11 11 0 0 1 14 0M5 7a6 6 0 0 1 8 0M8 10h2"/></svg>
            <svg viewBox="0 0 28 14"><rect x="1" y="2" width="23" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="3" y="4" width="19" height="6" rx="1" fill="currentColor"/><path d="M26 5v4" stroke="currentColor" strokeWidth="2"/></svg>
          </div>
        </div>
        <iframe
          ref={iframe}
          style={{visibility:ready?"visible":"hidden"}}
          src="/"
          title="Interactive Travel Library mobile app"
          allow="clipboard-read; clipboard-write"
        />
        <div className="demo-home-area" aria-hidden="true"><span/></div>
      </div>
      <span className="iphone-demo-speaker" aria-hidden="true"/>
    </section>
  </main>;
}
