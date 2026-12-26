"use client"

import { motion } from "framer-motion"
import { ArrowDown, Download, Mail } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const resumePath = "/Prity_Kumari_Full_Stack_Developer_Resume.pdf"

export default function Hero() {
  return (
    <section id="about" className="container mx-auto grid min-h-[80vh] scroll-mt-20 items-center gap-10 px-4 pb-16 pt-28 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="mb-3 font-medium text-primary">Software Developer · Backend & AI</p>
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">Hi, I&apos;m Prity Kumari</h1>
        <p className="mb-8 max-w-xl text-lg leading-8 text-muted-foreground">
          I build reliable backend services, REST APIs, and AI-powered applications. My work brings together Python, Node.js, FastAPI, React, and retrieval-augmented generation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="gap-2">
            <a href="mailto:ps1405440@gmail.com"><Mail className="h-4 w-4" /> Get in touch</a>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <a href={resumePath} download><Download className="h-4 w-4" /> Download resume</a>
          </Button>
        </div>
        <a href="#experience" className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          Explore my experience <ArrowDown className="h-4 w-4" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center"
      >
        <Image src="/hero.svg" alt="Abstract developer illustration" width={500} height={500} priority />
      </motion.div>
    </section>
  )
}
