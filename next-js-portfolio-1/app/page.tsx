"use client"
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import ResumeDetails from "@/components/sections/ResumeDetails";


export default function Home() {
  return (
 <main className="min-h-screen bg-background">
  <Hero/>
  <ResumeDetails/>
  <Skills/>
  <Projects/>
  <Contact/>
 </main>
  );
}
