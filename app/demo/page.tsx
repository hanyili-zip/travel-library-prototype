import type {Metadata} from "next";
import MobileDemoShell from "./mobile-demo-shell";

export const metadata:Metadata={
  title:"Travel Library — Mobile Demo",
  description:"A presentation-ready mobile demo of Travel Library."
};

export default function MobileDemo(){
  return <MobileDemoShell/>;
}
