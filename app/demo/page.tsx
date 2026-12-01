import type {Metadata} from "next";

export const metadata:Metadata={
  title:"Travel Library — Mobile Demo",
  description:"A presentation-ready mobile demo of Travel Library."
};

export default function MobileDemo(){
  return <main className="mobile-demo-stage">
    <section className="iphone-demo-frame" aria-label="Travel Library mobile app demo">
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
