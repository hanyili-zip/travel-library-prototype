"use client";

import {useLayoutEffect,useState} from "react";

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
      <div className="iphone-demo-screen">
        <iframe
          src="/"
          title="Interactive Travel Library mobile app"
          allow="clipboard-read; clipboard-write"
        />
      </div>
      <span className="iphone-demo-speaker" aria-hidden="true"/>
    </section>
  </main>;
}
